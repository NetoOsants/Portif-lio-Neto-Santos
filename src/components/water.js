export function createWaterSurface(canvas) {
  const context = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let frame = 0;
  let entrance = null;
  let ripples = [];
  let lastWake = 0;

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const scale = Math.min(window.devicePixelRatio || 1, 1.7);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context?.setTransform(scale, 0, 0, scale, 0, 0);
  }

  function strokeWave(now) {
    const progress = Math.min((now - entrance) / 1900, 1);
    const travel = 1 - (1 - progress) ** 2;
    const origin = width * (1.21 - travel * 0.94);
    const opacity = Math.sin(Math.PI * progress) * 0.72;
    const gradient = context.createLinearGradient(origin - width * 0.19, 0, width, height);
    gradient.addColorStop(0, "transparent");
    gradient.addColorStop(0.66, "rgba(137,245,255," + opacity + ")");
    gradient.addColorStop(1, "transparent");

    context.strokeStyle = gradient;
    for (let line = 0; line < 9; line++) {
      const spread = line * (height / 40);
      context.lineWidth = line % 3 === 0 ? 2 : 0.9;
      context.beginPath();
      context.moveTo(origin - width * 0.17, height * 1.04 + spread);
      context.bezierCurveTo(origin + width * 0.2, height * 0.91 + spread,
        origin + width * 0.15, height * 0.31 + spread, width * 1.13, height * 0.15 + spread);
      context.stroke();
    }
    if (progress >= 1) entrance = null;
  }

  function strokeRipple(ripple, now) {
    const progress = (now - ripple.start) / 1400;
    const radius = 12 + progress * Math.min(width * 0.48, 240) * ripple.size;
    const opacity = (1 - progress) ** 2 * ripple.size;
    const centerX = ripple.x * width;
    const centerY = ripple.y * height;

    for (let ring = 0; ring < 3; ring++) {
      const size = Math.max(2, radius - ring * (7 + progress * 12));
      context.strokeStyle = "rgba(160,251,255," + opacity / (1 + ring * 0.55) + ")";
      context.lineWidth = ring === 0 ? 2 : 1;
      context.beginPath();
      context.ellipse(centerX, centerY, size, size * 0.57, -0.19, 0, Math.PI * 2);
      context.stroke();
    }
  }

  function tick(now) {
    frame = 0;
    context.clearRect(0, 0, width, height);
    if (reducedMotion.matches) return stop();
    if (entrance !== null) strokeWave(now);
    ripples = ripples.filter(ripple => now - ripple.start < 1400);
    ripples.forEach(ripple => strokeRipple(ripple, now));
    if (entrance !== null || ripples.length) frame = requestAnimationFrame(tick);
  }

  function play() {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function ripple(x, y, size) {
    if (!context || reducedMotion.matches) return;
    const start = performance.now();
    if (size < 1 && start - lastWake < 145) return;
    if (size < 1) lastWake = start;
    ripples.push({ x, y, size, start });
    if (ripples.length > 12) ripples.shift();
    play();
  }

  function enter() {
    if (!context || reducedMotion.matches) return;
    entrance = performance.now();
    ripple(0.78, 0.66, 1);
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    entrance = null;
    ripples = [];
    context?.clearRect(0, 0, width, height);
  }

  const observer = new ResizeObserver(resize);
  resize();
  observer.observe(canvas);
  return {
    enter, ripple, stop,
    destroy() {
      stop();
      observer.disconnect();
    }
  };
}
