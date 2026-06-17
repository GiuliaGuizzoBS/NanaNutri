export const levels = [
  {
    id: "nivel-1",
    number: 1,
    section: "Introdução à nutrição",
    title: "O que é alimentação saudável?",
    description: "Entenda como escolhas variadas ajudam o corpo a crescer, brincar e aprender.",
    score: 10,
    content:
      "Alimentação saudável é comer de forma variada, com alimentos que dão energia, ajudam na construção do corpo e protegem a saúde. Nenhum alimento precisa resolver tudo sozinho: o equilíbrio vem da combinação.",
    question: "Qual opção combina melhor com uma alimentação saudável?",
    alternatives: [
      "Comer sempre o mesmo alimento",
      "Variar os alimentos ao longo do dia",
      "Pular refeições para sentir menos fome",
      "Tomar apenas suco nas refeições"
    ],
    correctAnswer: 1,
    explanation:
      "Variar os alimentos ajuda o corpo a receber diferentes nutrientes, como vitaminas, proteínas, carboidratos e minerais."
  },
  {
    id: "nivel-2",
    number: 2,
    section: "Introdução à nutrição",
    title: "Grupos alimentares",
    description: "Conheça os principais grupos de alimentos e por que cada um importa.",
    score: 10,
    content:
      "Os alimentos podem ser organizados em grupos, como frutas e verduras, cereais, proteínas, leite e derivados, óleos e gorduras. Cada grupo participa de uma função importante no corpo.",
    question: "Por que é bom comer alimentos de grupos diferentes?",
    alternatives: [
      "Porque todos têm exatamente os mesmos nutrientes",
      "Porque cada grupo contribui de um jeito para o organismo",
      "Porque deixa a comida sem sabor",
      "Porque elimina a necessidade de beber água"
    ],
    correctAnswer: 1,
    explanation:
      "Cada grupo alimentar oferece nutrientes diferentes. Por isso, combinar grupos deixa a refeição mais completa."
  },
  {
    id: "nivel-3",
    number: 3,
    section: "Alimentação saudável",
    title: "Frutas e verduras",
    description: "Veja como alimentos coloridos ajudam na proteção do corpo.",
    score: 10,
    content:
      "Frutas, verduras e legumes costumam ter fibras, vitaminas e minerais. As cores diferentes indicam uma boa variedade de nutrientes para o corpo.",
    question: "O que as fibras das frutas e verduras ajudam a fazer?",
    alternatives: [
      "Ajudam o intestino a funcionar melhor",
      "Transformam água em energia",
      "Substituem todas as proteínas",
      "Impedem o corpo de sentir sede"
    ],
    correctAnswer: 0,
    explanation:
      "As fibras ajudam no funcionamento do intestino e também contribuem para a sensação de saciedade."
  },
  {
    id: "nivel-4",
    number: 4,
    section: "Alimentação saudável",
    title: "Proteínas",
    description: "Aprenda como proteínas participam da construção e recuperação do corpo.",
    score: 15,
    content:
      "Proteínas ajudam a formar músculos, pele, cabelos e outras partes do corpo. Elas aparecem em alimentos como ovos, feijões, carnes, leite, iogurte e algumas sementes.",
    question: "Qual alimento é uma fonte comum de proteína?",
    alternatives: ["Refrigerante", "Ovo", "Bala", "Sal"],
    correctAnswer: 1,
    explanation:
      "O ovo é uma fonte comum de proteína. Feijões, carnes, leite e iogurte também podem contribuir."
  },
  {
    id: "nivel-5",
    number: 5,
    section: "Energia para o corpo",
    title: "Carboidratos",
    description: "Entenda como o corpo usa carboidratos como fonte de energia.",
    score: 15,
    content:
      "Carboidratos são importantes fontes de energia. Eles estão em alimentos como arroz, pão, mandioca, batata, milho, aveia e frutas.",
    question: "Qual é uma função importante dos carboidratos?",
    alternatives: [
      "Fornecer energia para o corpo",
      "Substituir o sono",
      "Evitar qualquer necessidade de proteínas",
      "Deixar a água mais doce"
    ],
    correctAnswer: 0,
    explanation:
      "Os carboidratos fornecem energia para estudar, brincar, caminhar e realizar atividades do dia a dia."
  },
  {
    id: "nivel-6",
    number: 6,
    section: "Energia para o corpo",
    title: "Gorduras boas",
    description: "Descubra que algumas gorduras também fazem parte do equilíbrio alimentar.",
    score: 15,
    content:
      "Gorduras boas, consumidas em quantidades adequadas, ajudam em funções importantes do corpo. Elas podem aparecer em alimentos como abacate, castanhas, azeite e alguns peixes.",
    question: "Qual opção pode ser fonte de gordura boa?",
    alternatives: ["Abacate", "Pirulito", "Refrigerante", "Açúcar puro"],
    correctAnswer: 0,
    explanation:
      "O abacate pode oferecer gorduras boas. O segredo é consumir com equilíbrio, dentro de uma alimentação variada."
  },
  {
    id: "nivel-7",
    number: 7,
    section: "Hábitos saudáveis",
    title: "Hidratação",
    description: "Veja por que beber água é essencial para o funcionamento do corpo.",
    score: 20,
    content:
      "A água ajuda a regular a temperatura do corpo, transportar nutrientes e manter o organismo funcionando bem. A sede é um sinal de que o corpo precisa de água.",
    question: "Qual bebida deve ser a principal escolha para hidratação?",
    alternatives: ["Água", "Refrigerante", "Energético", "Calda doce"],
    correctAnswer: 0,
    explanation:
      "A água é a melhor escolha para hidratar o corpo no dia a dia."
  },
  {
    id: "nivel-8",
    number: 8,
    section: "Hábitos saudáveis",
    title: "Montando um prato equilibrado",
    description: "Combine grupos alimentares para montar uma refeição mais completa.",
    score: 20,
    content:
      "Um prato equilibrado costuma combinar verduras e legumes, uma fonte de carboidrato, uma fonte de proteína e água para acompanhar. A ideia é montar variedade, não perfeição.",
    question: "Qual prato parece mais equilibrado?",
    alternatives: [
      "Arroz, feijão, frango, salada e água",
      "Apenas salgadinho",
      "Somente doce",
      "Refrigerante com bala"
    ],
    correctAnswer: 0,
    explanation:
      "Arroz, feijão, frango, salada e água combinam diferentes grupos alimentares em uma refeição mais completa."
  }
];

export const sections = levels.reduce((accumulator, level) => {
  const section = accumulator.find((item) => item.title === level.section);

  if (section) {
    section.levels.push(level);
    return accumulator;
  }

  return [
    ...accumulator,
    {
      title: level.section,
      levels: [level]
    }
  ];
}, []);

export function findLevelById(id) {
  return levels.find((level) => level.id === id);
}

export function getLevelStatus(levelId, completedLevelIds) {
  const index = levels.findIndex((level) => level.id === levelId);
  const completedSet = new Set(completedLevelIds);

  if (completedSet.has(levelId)) {
    return "completed";
  }

  if (index === 0 || completedSet.has(levels[index - 1]?.id)) {
    return "unlocked";
  }

  return "locked";
}
