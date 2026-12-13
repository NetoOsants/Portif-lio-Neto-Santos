import {useLayoutEffect, useRef} from 'react';

function settleTrack(track, position, speed = 0) {
  track.getAnimations().forEach(animation => animation.cancel());
  track.style.transform = '';
  if (!position || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const duration = Math.max(150, Math.min(285, Math.abs(position) / Math.max(speed, 0.85)));
  track.animate(
    [{transform: `translateX(${position}px)`}, {transform: 'translateX(0px)'}],
    {duration, easing: 'cubic-bezier(.23,1,.32,1)'}
  );
}

export default function useGallerySwipe(index, advance) {
  const trackRef = useRef(null);
  const gesture = useRef(null);
  const release = useRef(null);
  const dragged = useRef(false);
  const previousIndex = useRef(index);

  useLayoutEffect(() => {
    const track = trackRef.current;
    // A swipe already has momentum. Buttons get a short directional entrance.
    const delta = index - previousIndex.current;
    previousIndex.current = index;
    const direction = Math.abs(delta) > 1 ? -Math.sign(delta) : Math.sign(delta);
    const {position = direction * 22, speed} = release.current ?? {};
    settleTrack(track, position, speed);
    release.current = null;
  }, [index]);

  function cancelSwipe() {
    if (gesture.current?.axis === 'horizontal') {
      settleTrack(trackRef.current, gesture.current.position);
    }
    gesture.current = null;
  }

  function startSwipe(event) {
    if (event.touches.length !== 1) {
      cancelSwipe();
      return;
    }

    const {clientX: x, clientY: y} = event.touches[0];
    dragged.current = false;
    gesture.current = {
      x, y, lastX: x, lastTime: event.timeStamp, velocity: 0, axis: null,
    };
  }

  function moveSwipe(event) {
    const swipe = gesture.current;
    if (!swipe || swipe.axis === 'vertical' || event.touches.length !== 1) return;

    const track = trackRef.current;
    const {clientX: x, clientY: y} = event.touches[0];
    const distance = x - swipe.x;
    const vertical = y - swipe.y;
    if (!swipe.axis) {
      if (Math.max(Math.abs(distance), Math.abs(vertical)) < 8) return;
      swipe.axis = Math.abs(distance) > Math.abs(vertical) * 1.2 ? 'horizontal' : 'vertical';
      if (swipe.axis === 'vertical') return;

      dragged.current = true;
      swipe.origin = new DOMMatrixReadOnly(getComputedStyle(track).transform).m41;
      swipe.width = track.parentElement.clientWidth;
      swipe.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      track.getAnimations().forEach(animation => animation.cancel());
    }

    swipe.velocity = (x - swipe.lastX) / Math.max(1, event.timeStamp - swipe.lastTime);
    swipe.lastX = x;
    swipe.lastTime = event.timeStamp;
    swipe.position = Math.max(-swipe.width, Math.min(swipe.width, swipe.origin + distance));
    if (!swipe.reduce) track.style.transform = `translateX(${swipe.position}px)`;
  }

  function endSwipe(event) {
    const swipe = gesture.current;
    gesture.current = null;
    if (swipe?.axis !== 'horizontal') return;

    const distance = event.changedTouches[0].clientX - swipe.x;
    const velocity = event.timeStamp - swipe.lastTime < 80 ? swipe.velocity : 0;
    const fastFlick = Math.abs(distance) >= 20 && Math.sign(velocity) === Math.sign(distance)
      && Math.abs(velocity) > 0.45;
    const threshold = Math.max(45, Math.min(88, swipe.width * 0.18));
    if (Math.abs(distance) < threshold && !fastFlick) {
      settleTrack(trackRef.current, swipe.position);
      return;
    }

    const direction = distance < 0 ? 1 : -1;
    release.current = {position: swipe.position + direction * swipe.width, speed: Math.abs(velocity)};
    advance(direction);
  }

  function consumeSwipeClick(event) {
    const suppress = dragged.current && event.detail !== 0;
    dragged.current = false;
    return suppress;
  }

  return {
    trackRef, consumeSwipeClick,
    touchHandlers: {
      onTouchStart: startSwipe, onTouchMove: moveSwipe, onTouchEnd: endSwipe, onTouchCancel: cancelSwipe,
      onPointerDown: event => { if (event.pointerType !== 'touch') dragged.current = false; },
    },
  };
}
