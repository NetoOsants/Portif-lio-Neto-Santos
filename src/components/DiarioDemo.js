import {createElement as h, useRef, useState} from 'react';

const dailyTarget = 6.25;
const decimalPattern = '[0-9]+([,.][0-9]{1,2})?';
const decimal = new RegExp(`^(?:${decimalPattern})$`);
const format = new Intl.NumberFormat('pt-BR', {maximumFractionDigits: 2});
const formatPercent = new Intl.NumberFormat('pt-BR', {style: 'percent', maximumFractionDigits: 1});
const targetText = format.format(dailyTarget);
const limitMessage = `Informe até ${targetText} m para conferir o diário de exemplo.`;

function parseAmount(value) {
  return decimal.test(value) ? Number(value.replace(',', '.')) : NaN;
}

export default function DiarioDemo() {
  const [amount, setAmount] = useState(targetText);
  const [reason, setReason] = useState('');
  const [feedback, setFeedback] = useState(null);
  const amountInput = useRef(null);
  const reasonInput = useRef(null);
  const parsed = parseAmount(amount);
  const exceedsTarget = parsed > dailyTarget;
  const hasAmount = Number.isFinite(parsed) && !exceedsTarget;
  const ratio = hasAmount ? parsed / dailyTarget : 0;
  const belowTarget = hasAmount && parsed < dailyTarget;
  const state = exceedsTarget ? 'limit' : hasAmount ? (belowTarget ? 'below' : 'reached') : 'empty';
  const stateLabel = {limit:'Metragem acima do limite',below:'Abaixo da meta',reached:'Meta atingida',empty:'Informe a metragem'}[state];

  function changeAmount(value) {
    amountInput.current.setCustomValidity(parseAmount(value) > dailyTarget ? limitMessage : '');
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
          h('input', {id:'diario-amount',ref:amountInput,type:'text',inputMode:'decimal',required:true,pattern:decimalPattern,
            'aria-invalid':exceedsTarget || undefined,'aria-describedby':exceedsTarget ? 'diario-limit' : undefined,
            title:'Informe a metragem com até duas casas decimais.',value:amount,onChange:event=>changeAmount(event.target.value)}),
          h('span', {'aria-hidden':true}, 'm')),
        h('div', {className:'diario-presets',role:'group','aria-label':'Valores para testar'},
          [5,dailyTarget].map(value=>h('button', {type:'button',key:value,'aria-pressed':parsed===value,
            onClick:()=>changeAmount(format.format(value))}, `Testar ${format.format(value)} m`)))),
      h('div', {className:'diario-target'},
        h('div', {className:'diario-meter','aria-hidden':true,style:{'--demo-progress':`${ratio * 100}%`}},
          h('span', null, hasAmount ? formatPercent.format(ratio) : '—')),
        h('div', null,
          h('p', {className:'demo-label'}, 'Meta do dia'),
          h('p', {className:'diario-target-value'}, `${targetText} m`),
          hasAmount && h('span', {className:'sr-only'}, `${formatPercent.format(ratio)} da meta`))),
      h('div', {className:'diario-validation'},
        h('div', {className:'diario-state','aria-live':'polite'},
          h('span', {className:'diario-state-dot','aria-hidden':true}),
          h('strong', null, stateLabel),
          belowTarget && h('span', {className:'diario-remaining'}, `Faltam ${format.format(dailyTarget - parsed)} m`)),
        belowTarget ? h('div', {className:'diario-reason'},
          h('label', {htmlFor:'diario-reason'}, 'Justificativa obrigatória'),
          h('textarea', {id:'diario-reason',ref:reasonInput,required:true,rows:2,value:reason,
            'aria-invalid':feedback?.kind==='error' || undefined,
            placeholder:'Ex. A chuva interrompeu o serviço.',
            onChange:event=>{setReason(event.target.value);setFeedback(null);}})) :
          h('p', {className:'diario-instruction',id:exceedsTarget ? 'diario-limit' : undefined},
            exceedsTarget ? limitMessage : 'Teste 5 m para ver como o diário pede a justificativa.')),
      h('div', {className:'diario-actions'},
        h('button', {className:'diario-check',type:'submit'}, 'Conferir diário'),
        h('a', {href:'#transagua'}, 'Ver estudo de caso ', h('span', {'aria-hidden':true}, '↓'))),
      h('p', {className:'diario-feedback',role:'status','data-kind':feedback?.kind}, feedback?.text)));
}
