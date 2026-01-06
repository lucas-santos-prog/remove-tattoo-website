export type FAQType = {
    question: string;
    answer: string;
}
export const FAQList: FAQType[] = [
    {
        question: "Quantas sessões são necessárias?",
        answer:
        "O número varia de acordo com o tamanho, cor e profundidade da tatuagem. Em média, são necessárias de 6 a 10 sessões.",
    },
    {
        question: "O procedimento é doloroso?",
        answer:
        "A sensação é comparável à de fazer uma tatuagem. Utilizamos sistema de resfriamento para maior conforto.",
    },
    {
        question: "Qual o intervalo entre as sessões?",
        answer:
        "Recomendamos um intervalo de 6 a 8 semanas entre cada sessão para permitir a recuperação adequada da pele.",
    },
    {
        question: "Ficam cicatrizes?",
        answer:
        "Quando realizado corretamente, o procedimento não deixa cicatrizes. Nossa tecnologia avançada minimiza esse risco.",
    },
]

export type ProceduresType = {
    step: string;
    title: string;
    description: string;
}

export const ProceduresList: ProceduresType[] = [
    {
      step: "01",
      title: "Consulta Inicial",
      description: "Avaliação detalhada da tatuagem e definição do plano de tratamento",
    },
    {
      step: "02",
      title: "Sessões de Laser",
      description: "Aplicação do laser com intervalos adequados para recuperação da pele",
    },
    {
      step: "03",
      title: "Acompanhamento",
      description: "Monitoramento contínuo dos resultados e ajustes quando necessário",
    },
    {
      step: "04",
      title: "Finalização",
      description: "Avaliação final e orientações para manutenção da saúde da pele",
    },
];

export type ServicesType = {
    title: string;
    description: string;
    features: string[];
}

export const ServicesList = [
    {
      title: "Remoção Completa",
      description: "Remoção total da tatuagem com resultados progressivos",
      features: [
        "Avaliação personalizada",
        "Protocolo completo de tratamento",
        "Acompanhamento em todas as sessões",
        "Cuidados pós-tratamento inclusos",
      ],
    },
    {
      title: "Remoção Parcial",
      description: "Clareamento para cover-up ou modificação",
      features: [
        "Ideal para preparar nova tatuagem",
        "Clareamento direcionado",
        "Flexibilidade no tratamento",
        "Consultoria para novo design",
      ],
    },
    {
      title: "Remoção Express",
      description: "Tratamento intensivo para tatuagens pequenas",
      features: [
        "Tatuagens de até 5cm",
        "Menos sessões necessárias",
        "Resultados rápidos",
        "Preço especial",
      ],
    },
  ];