export const projects = [
  {
    id: "transagua", name: "Transágua SGOC", area: "Operações de campo",
    summary: "O diário de obra conecta a produção em metros, a presença da equipe e o abastecimento ao acompanhamento de cada contrato.",
    preview: "Painel e diário de obra",
    context: {
      challenge: "Conectar o que a equipe registra em campo ao que a supervisão precisa acompanhar em cada contrato.",
      contribution: "Desenvolvi o front-end. As telas deste estudo mostram a visão geral da operação, o detalhe do contrato e o diário de obra.",
      decision: "No diário, a justificativa aparece quando a produção fica abaixo da meta, junto ao campo de metragem que acionou o aviso.",
    },
    screens: [
      ["visao-geral","Visão geral","A operação em uma tela","O painel reúne campo, supervisão e gestão. O estado das obras fica ao lado dos contratos ativos e dos registros diários recebidos."],
      ["contrato","Contrato","Do consolidado ao contrato","No detalhe da obra MA-3, a equipe compara os 20 metros realizados com a meta de 200 e consulta combustível, ocorrências e diários registrados."],
      ["diario","Diário de obra","O registro começa em campo","Na frente de serviço, a equipe informa metragem, abastecimento e presença por função. Esses dados dão contexto à produção daquele dia."],
      ["justificativa","Abaixo da meta","Quando a produção fica abaixo da meta","A tela pede o motivo da diferença junto à metragem informada. Assim, quem revisa o diário consegue entender o que aconteceu na obra."]
    ]
  },
  {
    id: "adequa", name: "Adequa LGPD", area: "Governança de dados",
    summary: "O Adequa organiza o cadastro de processos, o mapeamento dos fluxos e o acompanhamento das metas de adequação.",
    preview: "Inventário e fluxos de dados",
    context: {
      challenge: "Reunir informações sobre o tratamento de dados de cada processo e facilitar a revisão entre as áreas envolvidas.",
      contribution: "Desenvolvi o front-end. Neste estudo, mostro as interfaces de cadastro, mapeamento dos fluxos e acompanhamento das metas.",
      decision: "O cadastro divide as informações em abas, como Armazenamento, Backup e Riscos. Quem preenche pode se concentrar em um assunto por vez.",
    },
    screens: [
      ["cadastro","Cadastro","Um inventário que começa pelo processo","O formulário reúne área responsável, titulares, base legal, retenção e compartilhamento. As abas organizam informações de armazenamento, backup e riscos."],
      ["fluxo","Fluxo de dados","O percurso da informação","A ficha do fluxo identifica finalidade, responsáveis, origem e tipos de dados. Com isso, quem revisa o processo pode acompanhar como a informação circula."],
      ["metas","Metas","Do inventário ao acompanhamento","A lista de metas organiza tarefas de migração, cadastro e validação. Os itens descrevem o papel de cada linha de revisão."],
      ["acesso","Acesso","A entrada no sistema","A tela de acesso antecede os espaços de cadastro e acompanhamento. Os valores dos campos foram ocultados nesta apresentação."]
    ]
  }
];

