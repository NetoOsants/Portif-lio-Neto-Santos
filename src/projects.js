export const projects = [
  {
    id: "transagua", name: "Transágua SGOC", area: "Operações de campo",
    summary: "Diário de obra e painel de contratos para registrar o serviço do dia e acompanhar a produção em campo.",
    preview: "Painel e diário de obra",
    context: {
      challenge: "A equipe registra metragem, presença e abastecimento no diário de obra. A supervisão precisa consultar esses dados por contrato.",
      contribution: "Fiz o front-end do painel, do detalhe de cada contrato e do formulário do diário de obra.",
      decision: "Quando a metragem fica abaixo da meta, o diário pede uma justificativa logo depois do valor informado.",
      screen: "justificativa",
      screenLabel: "Ver a justificativa no diário",
    },
    screens: [
      ["visao-geral","Visão geral","Painel de operações","O painel mostra contratos ativos, diários recebidos e o andamento das obras."],
      ["contrato","Contrato","Acompanhamento da obra MA-3","A tela mostra 20 metros realizados de uma meta de 200. Também reúne combustível, ocorrências e diários da obra."],
      ["diario","Diário de obra","Registro da equipe em campo","A equipe informa quanto executou, quanto abasteceu e quem estava presente em cada função."],
      ["justificativa","Abaixo da meta","Justificativa obrigatória","Aqui foram registrados 5 metros. Como a produção ficou abaixo da meta diária, o formulário abre um campo para explicar o motivo."]
    ]
  },
  {
    id: "adequa", name: "Adequa LGPD", area: "Governança de dados",
    summary: "Telas para cadastrar processos, mapear como os dados circulam e acompanhar as metas de adequação à LGPD.",
    preview: "Inventário e fluxos de dados",
    context: {
      challenge: "Cada processo reúne informações bem diferentes, como base legal, retenção e riscos. Quem revisa precisa saber onde encontrar cada informação.",
      contribution: "Fiz o front-end das telas de cadastro, fluxo de dados e acompanhamento das metas.",
      decision: "O cadastro abre nos dados do processo. Armazenamento, Backup e Riscos têm abas próprias, então dá para trabalhar em um assunto por vez.",
      screen: "cadastro",
      screenLabel: "Ver as abas do cadastro",
    },
    screens: [
      ["cadastro","Cadastro","Dados do processo","A primeira aba reúne os campos de área responsável, titulares, base legal, retenção e compartilhamento."],
      ["fluxo","Fluxo de dados","Ficha do fluxo","A ficha registra para que os dados são usados, de onde vêm e quem é responsável por eles."],
      ["metas","Metas","Metas de adequação","A tela lista tarefas de migração, cadastro e validação e indica o papel de cada linha de revisão."],
      ["acesso","Acesso","A entrada no sistema","A tela de acesso antecede os espaços de cadastro e acompanhamento. Os valores dos campos foram ocultados nesta apresentação."]
    ]
  }
];

