const phases = [
  {
    id: "fase-1",
    sectionId: "secao-1",
    order: 1,
    title: "O que é alimentação saudável?",
    shortDescription: "Entenda como variedade, equilíbrio e rotina ajudam o corpo.",
    score: 100,
    summary: {
      quick:
        "Alimentação saudável é comer de forma variada, equilibrada e adequada para o corpo ter energia, crescer, aprender, brincar e se proteger de doenças.",
      full:
        "Alimentação saudável não significa nunca comer doces ou comidas gostosas. Significa cuidar da rotina alimentar e escolher mais vezes alimentos que ajudam o corpo, como frutas, verduras, legumes, arroz, feijão, ovos, carnes, leite, água e outros alimentos naturais ou pouco processados. O corpo precisa de energia para estudar, correr, pensar, crescer e se recuperar. Nenhum alimento sozinho faz milagre: o importante é o conjunto das escolhas ao longo do dia. Comer bem também envolve equilíbrio, variedade, moderação e respeito aos alimentos que fazem parte da cultura da família."
    },
    questions: [
      ["O que melhor define alimentação saudável?", ["Comer sempre a mesma coisa", "Comer com variedade e equilíbrio", "Nunca comer nada doce", "Pular refeições"], "Comer com variedade e equilíbrio", "Alimentação saudável combina variedade, equilíbrio e escolhas adequadas para o corpo."],
      ["Por que variar os alimentos é importante?", ["Porque cada alimento pode ajudar de um jeito", "Porque deixa tudo mais caro", "Porque evita beber água", "Porque substitui o sono"], "Porque cada alimento pode ajudar de um jeito", "Alimentos diferentes oferecem nutrientes diferentes para energia, crescimento e proteção."],
      ["Doces e guloseimas devem ser:", ["A base da rotina", "Consumidos em todos os lanches", "Ocasionais, com moderação", "A única fonte de energia"], "Ocasionais, com moderação", "O problema não é comer uma vez ou outra, e sim deixar isso virar a base da rotina."],
      ["Qual opção ajuda mais na rotina?", ["Fruta, arroz, feijão e água", "Só refrigerante", "Só biscoito recheado", "Pular almoço"], "Fruta, arroz, feijão e água", "Alimentos simples e água ajudam o corpo no dia a dia."],
      ["Comer bem na infância e juventude ajuda a:", ["Ter energia para estudar e brincar", "Nunca sentir fome", "Não precisar dormir", "Evitar todos os alimentos naturais"], "Ter energia para estudar e brincar", "O corpo precisa de bons alimentos para crescer, aprender e se movimentar."],
      ["Qual frase é um mito?", ["Saudável pode ser gostoso", "Equilíbrio importa", "Saudável é sempre comida sem graça", "Variedade ajuda"], "Saudável é sempre comida sem graça", "Comida saudável pode ser saborosa, colorida e fazer parte da cultura da família."],
      ["O que significa equilíbrio na alimentação?", ["Comer de tudo em qualquer quantidade", "Fazer boas escolhas na maior parte do tempo", "Nunca comer arroz", "Comer só salada"], "Fazer boas escolhas na maior parte do tempo", "Equilíbrio é cuidar da rotina sem precisar buscar perfeição."],
      ["Alimentos naturais ou pouco processados são exemplos de:", ["Frutas, arroz, feijão e ovos", "Refrigerante e bala", "Salgadinho e refresco em pó", "Só doces"], "Frutas, arroz, feijão e ovos", "Esses alimentos ajudam o corpo com energia e nutrientes importantes."],
      ["Nenhum alimento sozinho faz milagre porque:", ["O conjunto das escolhas é o mais importante", "Todos são iguais", "Água substitui comida", "Comer bem não importa"], "O conjunto das escolhas é o mais importante", "A saúde depende da rotina e de várias escolhas ao longo do dia."],
      ["Uma escolha simples para melhorar o dia é:", ["Beber água e incluir uma fruta", "Trocar todas as refeições por doces", "Evitar qualquer alimento colorido", "Comer só quando estiver muito cansado"], "Beber água e incluir uma fruta", "Pequenas escolhas repetidas ajudam bastante na rotina alimentar."]
    ]
  },
  {
    id: "fase-2",
    sectionId: "secao-1",
    order: 2,
    title: "Grupos alimentares",
    shortDescription: "Conheça grupos de alimentos e a função de cada um.",
    score: 100,
    summary: {
      quick: "Os alimentos podem ser organizados em grupos. Cada grupo ajuda o corpo de uma forma diferente.",
      full:
        "Os principais grupos alimentares incluem frutas, verduras e legumes; cereais e tubérculos; feijões e outras leguminosas; carnes, ovos e leite; óleos e gorduras; açúcares e ultraprocessados. Variar os grupos ajuda o corpo a receber energia, proteínas, vitaminas, minerais e fibras. Arroz com feijão é uma combinação muito comum e nutritiva no Brasil. Conhecer os grupos ajuda crianças e jovens a fazerem escolhas melhores no prato e nos lanches."
    },
    questions: [
      ["O que são grupos alimentares?", ["Formas de organizar alimentos parecidos", "Times de futebol", "Regras para nunca comer fruta", "Apenas doces"], "Formas de organizar alimentos parecidos", "Os grupos ajudam a entender o papel de cada alimento."],
      ["Frutas, verduras e legumes ajudam principalmente com:", ["Vitaminas, minerais e fibras", "Somente açúcar", "Apenas sal", "Nada importante"], "Vitaminas, minerais e fibras", "Eles contribuem para proteção e bom funcionamento do corpo."],
      ["Cereais e tubérculos, como arroz e batata, costumam fornecer:", ["Energia", "Sono", "Ar para respirar", "Apenas água"], "Energia", "Esses alimentos ajudam o corpo a estudar, brincar e se movimentar."],
      ["Carnes, ovos, leite e feijões podem ajudar com:", ["Proteínas", "Só cor no prato", "Muito refrigerante", "Nenhum nutriente"], "Proteínas", "Proteínas ajudam no crescimento e na manutenção do corpo."],
      ["O feijão é importante porque:", ["Tem nutrientes e combina bem com arroz", "É igual refrigerante", "Substitui água", "Não alimenta"], "Tem nutrientes e combina bem com arroz", "Arroz com feijão é uma combinação nutritiva e comum no Brasil."],
      ["Vitaminas e minerais ajudam:", ["Em várias funções do corpo", "A deixar comida sempre doce", "A evitar qualquer refeição", "A trocar almoço por bala"], "Em várias funções do corpo", "Eles participam da proteção, dos ossos, sangue, olhos e muito mais."],
      ["As fibras ajudam principalmente:", ["O intestino a funcionar melhor", "A dormir menos", "A deixar tudo salgado", "A substituir proteína"], "O intestino a funcionar melhor", "Fibras também ajudam na saciedade."],
      ["Uma boa ideia para o prato é:", ["Variar grupos alimentares", "Escolher só um grupo sempre", "Retirar todos os legumes", "Comer só ultraprocessados"], "Variar grupos alimentares", "A variedade aumenta a chance de receber nutrientes diferentes."],
      ["Ultraprocessados devem aparecer:", ["Com menor frequência", "Em todas as refeições", "Como base do prato", "No lugar da água"], "Com menor frequência", "Eles costumam ter muito açúcar, sal e gorduras."],
      ["Conhecer os grupos alimentares ajuda a:", ["Fazer escolhas melhores", "Nunca sentir sede", "Parar de crescer", "Evitar comida de verdade"], "Fazer escolhas melhores", "Quando conhecemos os alimentos, fica mais fácil montar refeições equilibradas."]
    ]
  },
  {
    id: "fase-3",
    sectionId: "secao-1",
    order: 3,
    title: "Montando um prato equilibrado",
    shortDescription: "Aprenda a combinar alimentos como um time no prato.",
    score: 100,
    summary: {
      quick: "Um prato equilibrado combina diferentes tipos de alimentos para dar energia, força e proteção ao corpo.",
      full:
        "Um prato equilibrado costuma ter verduras e legumes, alimentos energéticos como arroz, batata, mandioca ou macarrão, e alimentos ricos em proteínas como feijão, ovo, frango, peixe ou carne. Não precisa ser perfeito todos os dias, mas quanto mais colorido e variado, melhor. Exemplos simples são arroz, feijão, frango e salada; macarrão, ovo e legumes; mandioca, peixe e verduras. Montar o prato é como montar um time: cada alimento tem uma função."
    },
    questions: [
      ["Um prato equilibrado deve ter:", ["Alimentos variados", "Só doce", "Só refrigerante", "Nada colorido"], "Alimentos variados", "Combinar grupos deixa o prato mais completo."],
      ["Arroz, batata e mandioca são exemplos de alimentos que dão:", ["Energia", "Sono", "Apenas sal", "Nenhum nutriente"], "Energia", "Eles ajudam o corpo a ter energia para o dia."],
      ["Feijão, ovo e frango ajudam principalmente com:", ["Proteínas", "Apenas açúcar", "Gás para o corpo", "Corante"], "Proteínas", "Proteínas ajudam na construção e recuperação do corpo."],
      ["Verduras e legumes são importantes porque:", ["Ajudam com vitaminas, minerais e fibras", "Substituem todas as refeições", "São sempre proibidos", "Não têm utilidade"], "Ajudam com vitaminas, minerais e fibras", "Eles participam da proteção e do funcionamento do corpo."],
      ["Um prato mais colorido geralmente indica:", ["Mais variedade", "Mais refrigerante", "Menos nutrientes", "Só alimentos iguais"], "Mais variedade", "Cores diferentes podem indicar nutrientes diferentes."],
      ["Qual combinação parece equilibrada?", ["Arroz, feijão, frango e salada", "Só biscoito", "Só refrigerante", "Bala com salgadinho"], "Arroz, feijão, frango e salada", "Essa opção combina energia, proteína e vegetais."],
      ["Equilíbrio no prato significa:", ["Combinar alimentos sem exageros", "Comer tudo em dobro", "Nunca comer arroz", "Comer só carne"], "Combinar alimentos sem exageros", "O prato equilibrado une funções diferentes."],
      ["Legumes no prato ajudam a:", ["Aumentar fibras e nutrientes", "Retirar toda energia", "Substituir água sempre", "Deixar o prato pior"], "Aumentar fibras e nutrientes", "Legumes contribuem para uma refeição mais rica."],
      ["Montar prato como um time quer dizer:", ["Cada alimento tem uma função", "Todos fazem a mesma coisa", "Só um alimento basta", "Não precisa variar"], "Cada alimento tem uma função", "Energia, força e proteção trabalham juntos."],
      ["Uma escolha simples no dia a dia é:", ["Colocar um legume ou salada quando possível", "Retirar toda comida de verdade", "Comer só doce", "Trocar almoço por refrigerante"], "Colocar um legume ou salada quando possível", "Pequenas mudanças ajudam a melhorar o prato."]
    ]
  },
  {
    id: "fase-4",
    sectionId: "secao-2",
    order: 4,
    title: "Carboidratos: energia para o dia",
    shortDescription: "Veja por que carboidratos dão energia para estudar e brincar.",
    score: 100,
    summary: {
      quick: "Carboidratos são fontes de energia para estudar, brincar, correr e pensar.",
      full:
        "Carboidratos estão em alimentos como arroz, pão, batata, mandioca, milho, macarrão, aveia e frutas. Eles ajudam o corpo a ter energia, inclusive o cérebro, que usa energia para pensar e aprender. Carboidratos em alimentos mais naturais são diferentes de doces e refrigerantes, que devem ser consumidos com moderação. Carboidrato não é vilão: o segredo está na quantidade, na qualidade e no equilíbrio com outros alimentos."
    },
    questions: [
      ["A principal função dos carboidratos é:", ["Fornecer energia", "Substituir água", "Evitar sono", "Virar vitamina sempre"], "Fornecer energia", "Carboidratos ajudam o corpo e o cérebro a terem energia."],
      ["Qual alimento é fonte de carboidrato?", ["Arroz", "Água pura", "Sal", "Pimenta"], "Arroz", "Arroz, pão, batata e mandioca são exemplos."],
      ["O cérebro usa energia para:", ["Pensar e aprender", "Virar músculo", "Não precisar dormir", "Substituir refeições"], "Pensar e aprender", "Estudar também gasta energia."],
      ["Carboidrato em arroz e batata é igual a refrigerante?", ["Não, a qualidade do alimento importa", "Sim, tudo é igual", "Refrigerante é sempre melhor", "Batata não alimenta"], "Não, a qualidade do alimento importa", "Alimentos mais naturais costumam trazer mais benefícios."],
      ["Carboidrato deve ser:", ["Parte de um prato equilibrado", "Sempre proibido", "A única coisa do prato", "Trocado por bala"], "Parte de um prato equilibrado", "Ele combina com proteínas, legumes, frutas e água."],
      ["O mito sobre carboidratos é:", ["Carboidrato é sempre ruim", "Arroz dá energia", "Frutas podem ter carboidrato", "Equilíbrio importa"], "Carboidrato é sempre ruim", "Carboidrato não é vilão; quantidade e qualidade importam."],
      ["Aveia e pão integral podem ser boas escolhas porque:", ["Podem ter mais fibras", "Não têm energia", "Substituem água", "São iguais a refrigerante"], "Podem ter mais fibras", "Integrais podem ajudar na saciedade e no intestino."],
      ["Para atividade física, carboidratos ajudam com:", ["Energia para se movimentar", "Sono eterno", "Falta de força", "Nenhum papel"], "Energia para se movimentar", "Correr, brincar e jogar usam energia."],
      ["Um lanche com melhor qualidade pode ser:", ["Fruta com aveia", "Só refrigerante", "Bala com salgadinho", "Açúcar puro"], "Fruta com aveia", "Essa opção traz energia e nutrientes."],
      ["O segredo ao comer carboidratos é:", ["Equilíbrio", "Exagerar sempre", "Nunca comer", "Misturar com refrigerante"], "Equilíbrio", "Carboidratos fazem parte de uma alimentação saudável quando bem escolhidos."]
    ]
  },
  {
    id: "fase-5",
    sectionId: "secao-2",
    order: 5,
    title: "Proteínas: construção e crescimento",
    shortDescription: "Entenda como proteínas ajudam no crescimento e na recuperação.",
    score: 100,
    summary: {
      quick: "Proteínas ajudam no crescimento, na força dos músculos e na recuperação do corpo.",
      full:
        "Proteínas estão em ovos, carnes, frango, peixe, leite, queijo, iogurte, feijão, lentilha, grão-de-bico e soja. Elas são importantes para crianças e adolescentes porque ajudam o corpo a crescer e se desenvolver. Não é necessário comer carne em todas as refeições para ter proteína, pois feijões e outros alimentos também ajudam. Proteínas fazem parte de um prato equilibrado junto com carboidratos, frutas, verduras e água."
    },
    questions: [
      ["Proteínas ajudam principalmente em:", ["Crescimento e recuperação", "Só deixar comida doce", "Substituir água", "Tirar toda energia"], "Crescimento e recuperação", "Elas ajudam o corpo a construir e reparar partes importantes."],
      ["Qual é fonte de proteína?", ["Ovo", "Refrigerante", "Bala", "Açúcar"], "Ovo", "Ovo é uma fonte comum de proteína."],
      ["Crianças e adolescentes precisam de proteínas porque:", ["Estão crescendo", "Não precisam de energia", "Devem evitar feijão", "Não podem comer frutas"], "Estão crescendo", "Proteínas ajudam no desenvolvimento."],
      ["Músculos precisam de:", ["Proteínas e outros cuidados", "Só doces", "Apenas refrigerante", "Nada de comida"], "Proteínas e outros cuidados", "Proteínas ajudam, mas o equilíbrio do prato também importa."],
      ["Uma fonte vegetal de proteína é:", ["Feijão", "Refrigerante", "Pirulito", "Sal"], "Feijão", "Feijão, lentilha e grão-de-bico podem contribuir."],
      ["É obrigatório comer carne em todas as refeições?", ["Não", "Sim, sempre", "Só carne basta", "Carne substitui água"], "Não", "Existem várias fontes de proteína, inclusive vegetais."],
      ["Depois de brincar ou se exercitar, proteínas ajudam na:", ["Recuperação do corpo", "Perda de água para sempre", "Troca do sono", "Falta de energia"], "Recuperação do corpo", "Elas participam da manutenção dos tecidos."],
      ["Proteína deve aparecer:", ["Com equilíbrio no prato", "Em exagero sempre", "Nunca com arroz", "Somente em doces"], "Com equilíbrio no prato", "O prato precisa de vários grupos alimentares."],
      ["Leite, queijo e iogurte podem oferecer:", ["Proteínas", "Apenas corante", "Só sal", "Nada útil"], "Proteínas", "Esses alimentos também podem contribuir com proteína."],
      ["Exagerar em qualquer grupo alimentar:", ["Não é necessário", "É sempre melhor", "Substitui variedade", "Evita beber água"], "Não é necessário", "Equilíbrio é mais importante que exagero."]
    ]
  },
  {
    id: "fase-6",
    sectionId: "secao-2",
    order: 6,
    title: "Vitaminas, minerais e fibras",
    shortDescription: "Conheça nutrientes que protegem e regulam o corpo.",
    score: 100,
    summary: {
      quick: "Vitaminas, minerais e fibras ajudam o corpo a funcionar bem e protegem a saúde.",
      full:
        "Vitaminas e minerais estão presentes em frutas, verduras, legumes, feijões, leite e outros alimentos naturais. Eles ajudam olhos, ossos, sangue, imunidade e várias funções do corpo. As fibras ajudam o intestino a funcionar melhor e dão sensação de saciedade. Comer alimentos coloridos aumenta a chance de consumir diferentes nutrientes. Bons exemplos são cenoura, laranja, banana, couve, feijão, mamão e maçã."
    },
    questions: [
      ["Vitaminas ajudam o corpo a:", ["Funcionar bem", "Nunca dormir", "Trocar água por refrigerante", "Evitar frutas"], "Funcionar bem", "Elas participam de várias funções importantes."],
      ["Minerais podem ajudar em:", ["Ossos e sangue", "Deixar tudo doce", "Substituir refeições", "Tirar fome para sempre"], "Ossos e sangue", "Minerais participam de partes importantes do corpo."],
      ["Fibras ajudam principalmente:", ["O intestino", "A televisão", "A dormir menos", "O refrigerante"], "O intestino", "Fibras ajudam no funcionamento intestinal."],
      ["Frutas costumam oferecer:", ["Vitaminas, minerais e fibras", "Apenas sal", "Somente gordura", "Nada"], "Vitaminas, minerais e fibras", "Frutas são alimentos importantes na rotina."],
      ["Verduras e legumes são importantes porque:", ["Trazem nutrientes e fibras", "Devem ser sempre evitados", "Substituem sono", "São iguais a bala"], "Trazem nutrientes e fibras", "Eles ajudam a proteger e regular o corpo."],
      ["Prato colorido pode indicar:", ["Variedade de nutrientes", "Menos saúde sempre", "Só corante", "Falta de alimentos"], "Variedade de nutrientes", "Cores diferentes ajudam a variar nutrientes."],
      ["Imunidade é ligada a:", ["Defesa do corpo", "Apenas doces", "Evitar água", "Não comer legumes"], "Defesa do corpo", "Vários nutrientes ajudam o corpo a se proteger."],
      ["Couve, mamão e maçã são exemplos de:", ["Alimentos naturais", "Ultraprocessados", "Refrigerantes", "Salgadinhos"], "Alimentos naturais", "Eles podem fazer parte de uma alimentação variada."],
      ["Saciedade significa:", ["Sensação de estar satisfeito", "Nunca sentir sede", "Comer sem parar", "Trocar almoço por bala"], "Sensação de estar satisfeito", "Fibras podem ajudar nessa sensação."],
      ["Uma forma simples de consumir mais nutrientes é:", ["Variar frutas e verduras", "Comer só doces", "Evitar feijão", "Beber menos água"], "Variar frutas e verduras", "Variedade ajuda o corpo a receber nutrientes diferentes."]
    ]
  },
  {
    id: "fase-7",
    sectionId: "secao-3",
    order: 7,
    title: "Hidratação: a importância da água",
    shortDescription: "Entenda por que beber água ajuda atenção, energia e saúde.",
    score: 100,
    summary: {
      quick: "Beber água é essencial para o corpo funcionar bem, manter a atenção e evitar cansaço.",
      full:
        "A água participa de quase tudo no corpo: digestão, circulação, temperatura corporal, funcionamento do cérebro e dos músculos. Sede, boca seca, urina muito escura e dor de cabeça podem ser sinais de pouca água. Refrigerantes, sucos artificiais e energéticos não substituem a água. Para crianças e jovens, levar garrafinha para a escola pode ajudar muito. Frutas também ajudam na hidratação, mas a água continua sendo a melhor escolha."
    },
    questions: [
      ["A água ajuda no corpo em:", ["Muitas funções importantes", "Apenas deixar doce", "Trocar almoço", "Evitar dormir"], "Muitas funções importantes", "Ela participa da digestão, circulação, temperatura e muito mais."],
      ["Um sinal de pouca água pode ser:", ["Urina muito escura", "Mais energia sempre", "Não sentir sede nunca", "Cabelo azul"], "Urina muito escura", "Urina muito escura pode indicar que é preciso beber mais água."],
      ["Água ajuda a manter:", ["Concentração e funcionamento do corpo", "Só vontade de comer doce", "Falta de atenção", "Menos saúde"], "Concentração e funcionamento do corpo", "O cérebro também precisa de água."],
      ["Durante atividade física, água ajuda:", ["Na hidratação", "A substituir comida para sempre", "A virar refrigerante", "A evitar suor sempre"], "Na hidratação", "Movimento e calor aumentam a necessidade de água."],
      ["Refrigerante substitui água?", ["Não", "Sim, sempre", "Só se for gelado", "Água não importa"], "Não", "Refrigerantes podem ter muito açúcar e não devem substituir água."],
      ["Uma boa ideia para a escola é:", ["Levar garrafinha", "Nunca beber água", "Só beber energético", "Trocar água por bala"], "Levar garrafinha", "A garrafinha ajuda a lembrar de beber água."],
      ["Frutas com bastante água:", ["Podem ajudar na hidratação", "Substituem água para sempre", "São iguais a refrigerante", "Devem ser evitadas"], "Podem ajudar na hidratação", "Frutas ajudam, mas água continua sendo a principal bebida."],
      ["No calor, geralmente precisamos:", ["Prestar mais atenção à água", "Beber menos", "Evitar água", "Só tomar refrigerante"], "Prestar mais atenção à água", "O calor pode aumentar a perda de água pelo suor."],
      ["Boca seca pode ser:", ["Sinal de sede", "Sinal de proteína", "Sinal de muito doce saudável", "Nada a ver com água"], "Sinal de sede", "Boca seca pode indicar que o corpo precisa de líquidos."],
      ["Um hábito diário saudável é:", ["Beber água ao longo do dia", "Esperar sempre dor de cabeça", "Trocar água por suco artificial", "Nunca levar garrafa"], "Beber água ao longo do dia", "Beber água aos poucos ajuda a manter o corpo funcionando bem."]
    ]
  },
  {
    id: "fase-8",
    sectionId: "secao-3",
    order: 8,
    title: "Açúcar, sal e ultraprocessados",
    shortDescription: "Aprenda a reconhecer exageros e fazer escolhas conscientes.",
    score: 100,
    summary: {
      quick: "Doces, salgadinhos, refrigerantes e ultraprocessados podem fazer parte de momentos especiais, mas não devem ser a base da alimentação.",
      full:
        "Ultraprocessados geralmente vêm em embalagens chamativas e podem ter muito açúcar, sal, gorduras e aditivos. Exemplos são refrigerantes, salgadinhos de pacote, biscoitos recheados, macarrão instantâneo, doces industrializados e alguns embutidos. O problema não é comer uma vez em uma festa, mas consumir todos os dias no lugar de comida de verdade. Excesso de açúcar pode prejudicar dentes e energia; excesso de sal pode prejudicar a saúde no futuro. O objetivo é fazer escolhas melhores sem proibição radical."
    },
    questions: [
      ["Ultraprocessados geralmente são:", ["Produtos muito industrializados", "Frutas frescas", "Água pura", "Feijão cozido"], "Produtos muito industrializados", "Eles costumam ter muitos ingredientes e aditivos."],
      ["Excesso de açúcar pode prejudicar:", ["Dentes e energia", "Apenas o prato", "A cor da água", "O nome dos alimentos"], "Dentes e energia", "Muito açúcar pode causar problemas nos dentes e oscilações de energia."],
      ["Excesso de sal pode prejudicar:", ["A saúde no futuro", "A vontade de brincar sempre", "A cor da fruta", "Nada"], "A saúde no futuro", "Consumir muito sal com frequência pode trazer riscos."],
      ["Refrigerantes devem ser:", ["Ocasionais", "A base da hidratação", "Substitutos da água", "Obrigatórios"], "Ocasionais", "Eles não devem substituir a água no dia a dia."],
      ["Biscoito recheado é exemplo de:", ["Ultraprocessado", "Verdura", "Leguminosa", "Água"], "Ultraprocessado", "Costuma ter muito açúcar, gordura e aditivos."],
      ["Salgadinhos de pacote devem aparecer:", ["Com menor frequência", "Em todas as refeições", "No lugar do almoço", "Como única comida"], "Com menor frequência", "O consumo diário pode atrapalhar uma rotina saudável."],
      ["Comer doce em uma festa é diferente de:", ["Comer doce como base todos os dias", "Beber água", "Comer arroz", "Lavar as mãos"], "Comer doce como base todos os dias", "Rotina e exceção são coisas diferentes."],
      ["Comida de verdade inclui:", ["Arroz, feijão, legumes e frutas", "Só refrigerante", "Só biscoito recheado", "Apenas salgadinho"], "Arroz, feijão, legumes e frutas", "Alimentos simples ajudam mais a rotina."],
      ["Escolha consciente significa:", ["Pensar na frequência e quantidade", "Proibir tudo para sempre", "Comer sem olhar", "Nunca experimentar nada"], "Pensar na frequência e quantidade", "Consciência ajuda sem precisar radicalizar."],
      ["Uma troca melhor no lanche pode ser:", ["Fruta ou sanduíche simples", "Refrigerante com bala", "Só salgadinho", "Biscoito recheado todos os dias"], "Fruta ou sanduíche simples", "Opções simples podem alimentar melhor."]
    ]
  },
  {
    id: "fase-9",
    sectionId: "secao-3",
    order: 9,
    title: "Lanches inteligentes e rotina saudável",
    shortDescription: "Monte lanches simples, gostosos e nutritivos.",
    score: 100,
    summary: {
      quick: "Um bom lanche ajuda a manter energia entre as refeições e pode ser simples, gostoso e nutritivo.",
      full:
        "Lanches saudáveis não precisam ser caros nem complicados. Boas opções incluem fruta, pão com ovo, iogurte, vitamina de fruta, milho, tapioca, queijo, castanhas em pequena quantidade, sanduíche simples e bolo caseiro com menos açúcar. O lanche deve ajudar a matar a fome e dar energia, não apenas ter muito açúcar. Uma boa rotina inclui café da manhã, almoço, lanche, jantar, água e sono. Organizar uma fruta ou garrafinha já melhora o dia."
    },
    questions: [
      ["Um lanche inteligente deve:", ["Dar energia e ajudar na fome", "Ter só açúcar", "Substituir água sempre", "Ser sempre caro"], "Dar energia e ajudar na fome", "Lanche bom pode ser simples e nutritivo."],
      ["Uma opção simples de lanche é:", ["Fruta", "Só refrigerante", "Bala com salgadinho", "Açúcar puro"], "Fruta", "Frutas são práticas e nutritivas."],
      ["Pão com ovo pode ser um lanche:", ["Simples e nutritivo", "Sempre proibido", "Sem proteína", "Igual refrigerante"], "Simples e nutritivo", "Ele pode oferecer energia e proteína."],
      ["Iogurte pode fazer parte:", ["De um lanche", "Só do almoço obrigatório", "De um refrigerante", "De uma bala"], "De um lanche", "Iogurte pode ser uma opção prática."],
      ["Excesso de açúcar no lanche pode:", ["Dar energia rápida e depois cansaço", "Ser sempre ideal", "Substituir almoço", "Melhorar tudo sempre"], "Dar energia rápida e depois cansaço", "Muito açúcar não sustenta por muito tempo."],
      ["Rotina alimentar pode incluir:", ["Café, almoço, lanche e jantar", "Só uma refeição", "Apenas doces", "Nada de água"], "Café, almoço, lanche e jantar", "Organização ajuda o corpo ao longo do dia."],
      ["Para lanche escolar, uma boa ideia é:", ["Levar fruta ou sanduíche simples", "Levar só refrigerante", "Não comer nunca", "Levar apenas bala"], "Levar fruta ou sanduíche simples", "Planejar ajuda a fazer escolhas melhores."],
      ["Energia entre refeições ajuda a:", ["Manter disposição", "Evitar água", "Trocar sono", "Nunca sentir sede"], "Manter disposição", "Um bom lanche pode ajudar nos estudos e brincadeiras."],
      ["Planejar o lanche significa:", ["Pensar antes no que levar", "Comprar qualquer coisa sempre", "Nunca variar", "Evitar comida de verdade"], "Pensar antes no que levar", "Um pouco de organização melhora a rotina."],
      ["Lanche saudável precisa ser caro?", ["Não", "Sim, sempre", "Só se for importado", "Nunca pode ser caseiro"], "Não", "Lanches simples e caseiros também podem ser bons."]
    ]
  }
];

function buildQuestion(phaseId, question, index) {
  return {
    id: `${phaseId}-q${index + 1}`,
    question: question[0],
    options: question[1],
    correctAnswer: question[2],
    explanation: question[3]
  };
}

export const learningSections = [
  {
    id: "secao-1",
    title: "Primeiros passos na alimentação",
    description: "Aprenda os conceitos básicos para montar uma alimentação mais equilibrada.",
    phases: phases
      .filter((phase) => phase.sectionId === "secao-1")
      .map((phase) => ({
        ...phase,
        questions: phase.questions.map((question, index) => buildQuestion(phase.id, question, index))
      }))
  },
  {
    id: "secao-2",
    title: "Nutrientes que dão força ao corpo",
    description: "Entenda como carboidratos, proteínas, vitaminas, minerais e fibras ajudam você.",
    phases: phases
      .filter((phase) => phase.sectionId === "secao-2")
      .map((phase) => ({
        ...phase,
        questions: phase.questions.map((question, index) => buildQuestion(phase.id, question, index))
      }))
  },
  {
    id: "secao-3",
    title: "Hábitos saudáveis no dia a dia",
    description: "Cuide da hidratação, dos lanches e das escolhas da rotina.",
    phases: phases
      .filter((phase) => phase.sectionId === "secao-3")
      .map((phase) => ({
        ...phase,
        questions: phase.questions.map((question, index) => buildQuestion(phase.id, question, index))
      }))
  }
];

export const levels = learningSections
  .flatMap((section) =>
    section.phases.map((phase) => ({
      ...phase,
      number: phase.order,
      section: section.title,
      description: phase.shortDescription,
      content: phase.summary.quick
    }))
  )
  .sort((a, b) => a.order - b.order);

export const sections = learningSections.map((section) => ({
  title: section.title,
  description: section.description,
  levels: section.phases.map((phase) => ({
    ...phase,
    number: phase.order,
    section: section.title,
    description: phase.shortDescription,
    content: phase.summary.quick
  }))
}));

export function findLevelById(id) {
  return levels.find((level) => level.id === id);
}

export function getNextLevel(currentId) {
  const index = levels.findIndex((level) => level.id === currentId);
  return index >= 0 ? levels[index + 1] : null;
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
