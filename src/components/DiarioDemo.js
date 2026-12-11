import {createElement as h, useRef, useState} from 'react';

const dailyTarget = 6.25;
const decimalPattern = '[0-9]+([,.][0-9]{1,2})?';
const decimal = new RegExp(`^(?:${decimalPattern})$`);
const format = new Intl.NumberFormat('pt-BR', {maximumFractionDigits: 2});
const formatPercent = new Intl.NumberFormat('pt-BR', {style: 'percent', maximumFractionDigits: 1});

export default function DiarioDemo() {
  const [amount, setAmount] = useState('7');
  const [reason, setReason] = useState('');
  const [feedback, setFeedback] = useState(null);
  const reasonInput = useRef(null);
  const parsed = decimal.test(amount) ? Number(amount.replace(',', '.')) : NaN;
  const hasAmount = Number.isFinite(parsed);
  const ratio = hasAmount ? parsed / dailyTarget : 0;
  const belowTarget = hasAmount && parsed < dailyTarget;
  const state = hasAmount ? (belowTarget ? 'below' : 'reached') : 'empty';

  function changeAmount(value) {
    setAmount(value);
    setFeedback(null);
  }

  function checkRecord(event) {
    event.preventDefault();
    if (!hasAmount) {
      setFeedback({kind:'error', text:'Confira a metragem informada.'});
      return;
    }
    if (belowTarget && !reason.trim()) {
      setFeedback({kind:'error', text:'Preencha a justificativa antes de conferir o diário.'});
      reasonInput.current.focus();
      return;
    }
    setFeedback({kind:'success', text:'Diário de exemplo validado.'});
  }

  return h('section', {id:'diario-demo', className:'diario-demo', 'data-result':state, 'aria-labelledby':'diario-demo-title'},
    h('div', {className:'diario-top'},
      h('div', null,
        h('p', {className:'demo-label'}, 'Transágua SGOC'),
        h('h2', {id:'diario-demo-title'}, 'Diário de obra')),
      h('span', {className:'demo-mark'}, 'Demonstração')),
    h('form', {className:'diario-form', onSubmit:checkRecord},
      h('div', {className:'diario-controls'},
        h('label', {htmlFor:'diario-amount'}, 'Metragem executada'),
        h('div', {className:'diario-input'},
          h('input', {id:'diario-amount',type:'text',inputMode:'decimal',required:true,pattern:decimalPattern,
            title:'Informe a metragem com até duas casas decimais.',value:amount,onChange:event=>changeAmount(event.target.value)}),
          h('span', {'aria-hidden':true}, 'm')),
        h('div', {className:'diario-presets',role:'group','aria-label':'Valores para testar'},
          ['5','7'].map(value=>h('button', {type:'button',key:value,'aria-pressed':amount===value,onClick:()=>changeAmount(value)}, `Testar ${value} m`)))),
      h('div', {className:'diario-target'},
        h('div', {className:'diario-meter','aria-hidden':true,style:{'--demo-progress':`${Math.min(ratio, 1) * 100}%`}},
          h('span', null, hasAmount ? formatPercent.format(ratio) : '—')),
        h('div', null,
          h('p', {className:'demo-label'}, 'Meta do dia'),
          h('p', {className:'diario-target-value'}, `${format.format(dailyTarget)} m`),
          hasAmount && h('span', {className:'sr-only'}, `${formatPercent.format(ratio)} da meta`))),
      h('div', {className:'diario-validation'},
        h('div', {className:'diario-state','aria-live':'polite'},
          h('span', {className:'diario-state-dot','aria-hidden':true}),
          h('strong', null, belowTarget ? 'Abaixo da meta' : hasAmount ? 'Meta atingida' : 'Informe a metragem'),
          belowTarget && h('span', {className:'diario-remaining'}, `Faltam ${format.format(dailyTarget - parsed)} m`)),
        belowTarget ? h('div', {className:'diario-reason'},
          h('label', {htmlFor:'diario-reason'}, 'Justificativa obrigatória'),
          h('textarea', {id:'diario-reason',ref:reasonInput,required:true,rows:2,value:reason,
            'aria-invalid':feedback?.kind==='error' || undefined,
            placeholder:'Ex. A chuva interrompeu o serviço.',
            onChange:event=>{setReason(event.target.value);setFeedback(null);}})) :
          h('p', {className:'diario-instruction'}, 'Teste 5 m para ver como o diário pede a justificativa.')),
      h('div', {className:'diario-actions'},
        h('button', {className:'diario-check',type:'submit'}, 'Conferir diário'),
        h('a', {href:'#transagua'}, 'Ver estudo de caso ', h('span', {'aria-hidden':true}, '↓'))),
      h('p', {className:'diario-feedback',role:'status','data-kind':feedback?.kind}, feedback?.text)));
}
