export const projects = [
  {
    id: "transagua", name: "Transágua SGOC", area: "Operações de campo",
    demoId: "diario-demo", demoLabel: "Testar o diário de obra",
    summary: "No canteiro, a equipe registra o serviço do dia. Na supervisão, os dados viram indicadores por contrato. Desenvolvi o front-end das duas etapas.",
    prompt: "A meta é de 6,25 m. O que muda no diário se a equipe registrar 5 m?",
    screens: [
      ["visao-geral","Visão geral","Painel de operações","O painel mostra contratos ativos, diários recebidos e o andamento das obras."],
      ["contrato","Contrato","Acompanhamento da obra MA-3","A tela mostra 20 metros realizados de uma meta de 200. Também reúne combustível, ocorrências e diários da obra."],
      ["diario","Diário de obra","Registro da equipe em campo","A equipe informa quanto executou, quanto abasteceu e quem estava presente em cada função."],
      ["justificativa","Abaixo da meta","Justificativa obrigatória","Aqui foram registrados 5 metros. Como a produção ficou abaixo da meta diária, o formulário abre um campo para explicar o motivo."]
    ]
  },
  {
    id: "adequa", name: "Adequa LGPD", area: "Governança de dados",
    demoId: "adequa-demo", demoLabel: "Explorar o cadastro",
    summary: "Para facilitar a revisão de processos, organizei o cadastro em abas por assunto. Também desenvolvi as telas de fluxo de dados e de metas.",
    prompt: "Como conferir quem tem acesso aos dados sem percorrer o cadastro inteiro?",
    screens: [
      ["cadastro","Cadastro","Dados do processo","A primeira aba reúne os campos de área responsável, titulares, base legal, retenção e compartilhamento."],
      ["fluxo","Fluxo de dados","Ficha do fluxo","A ficha registra para que os dados são usados, de onde vêm e quem é responsável por eles."],
      ["metas","Metas","Metas de adequação","A tela lista tarefas de migração, cadastro e validação e indica o papel de cada linha de revisão."],
      ["acesso","Acesso","A entrada no sistema","A tela de acesso antecede os espaços de cadastro e acompanhamento. Os valores dos campos foram ocultados nesta apresentação."]
    ]
  }
];

