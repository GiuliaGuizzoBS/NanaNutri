export const learningSections = [
  {
    id: "secao-1",
    title: "🌱 Primeiros passos na alimentação",
    description:
      "Aprenda o que é comer bem, conheça os grupos de alimentos e descubra como montar um prato equilibrado.",
    phases: [
      {
        id: "fase-1",
        sectionId: "secao-1",
        order: 1,
        title: "🍽️ O que é alimentação saudável?",
        shortDescription:
          "Entenda que alimentação saudável é equilíbrio, variedade e boas escolhas no dia a dia.",
        score: 100,
        summary: {
          quick:
            "Alimentação saudável é comer de forma variada e equilibrada para o corpo ter energia, crescer, estudar, brincar e se proteger.",
          full:
            "Alimentação saudável não significa nunca comer doce, bolo ou uma comida de festa. Significa que, na maior parte da rotina, a pessoa escolhe alimentos que ajudam o corpo a funcionar bem. Frutas, verduras, legumes, arroz, feijão, ovos, carnes, leite, água e preparações caseiras são exemplos de escolhas que podem fazer parte de uma alimentação equilibrada. O corpo precisa de energia para estudar, correr, brincar, pensar e crescer. Também precisa de nutrientes para proteger a saúde, fortalecer ossos, músculos, sangue e imunidade. Nenhum alimento sozinho resolve tudo. O mais importante é o conjunto das escolhas: variar os alimentos, comer com atenção, beber água e evitar que ultraprocessados virem a base da alimentação.",
        },
        questions: [
          {
            id: "fase-1-q1",
            difficulty: "facil",
            question: "O que significa ter uma alimentação saudável?",
            options: [
              "Comer de forma variada e equilibrada na rotina",
              "Comer apenas salada todos os dias",
              "Nunca comer algo gostoso",
              "Pular refeições para comer menos",
            ],
            correctAnswer: "Comer de forma variada e equilibrada na rotina",
            explanation:
              "Alimentação saudável envolve variedade, equilíbrio e boas escolhas na maior parte dos dias, não proibição total de alimentos.",
          },
          {
            id: "fase-1-q2",
            difficulty: "facil",
            question:
              "Qual destes alimentos é um exemplo de alimento in natura?",
            options: ["Banana", "Refrigerante", "Biscoito recheado", "Salgadinho de pacote"],
            correctAnswer: "Banana",
            explanation:
              "Alimentos in natura vêm diretamente de plantas ou animais, como frutas, verduras, ovos e carnes frescas.",
          },
          {
            id: "fase-1-q3",
            difficulty: "facil",
            question:
              "Por que o corpo precisa de alimentos variados?",
            options: [
              "Porque alimentos diferentes oferecem nutrientes diferentes",
              "Porque todos os alimentos têm exatamente a mesma função",
              "Porque variar impede a pessoa de beber água",
              "Porque só doces dão energia",
            ],
            correctAnswer: "Porque alimentos diferentes oferecem nutrientes diferentes",
            explanation:
              "Cada alimento pode oferecer energia, proteínas, vitaminas, minerais, fibras ou água. Por isso a variedade é importante.",
          },
          {
            id: "fase-1-q4",
            difficulty: "facil",
            question:
              "Qual atitude combina mais com uma rotina alimentar saudável?",
            options: [
              "Beber água e comer alimentos variados",
              "Tomar refrigerante no lugar de água todos os dias",
              "Comer só um tipo de alimento",
              "Trocar almoço por salgadinho todos os dias",
            ],
            correctAnswer: "Beber água e comer alimentos variados",
            explanation:
              "Beber água e variar os alimentos ajuda o corpo a ter energia e nutrientes para funcionar melhor.",
          },
          {
            id: "fase-1-q5",
            difficulty: "medio",
            question:
              "Uma pessoa come bolo em uma festa. Isso significa que a alimentação dela deixou de ser saudável?",
            options: [
              "Não necessariamente, porque o mais importante é a rotina",
              "Sim, qualquer doce estraga toda a alimentação",
              "Sim, porque festa nunca pode ter comida",
              "Não, porque bolo substitui todas as refeições",
            ],
            correctAnswer: "Não necessariamente, porque o mais importante é a rotina",
            explanation:
              "Um alimento de festa pode aparecer ocasionalmente. O que mais importa é a base da alimentação no dia a dia.",
          },
          {
            id: "fase-1-q6",
            difficulty: "medio",
            question:
              "Qual opção representa melhor uma escolha equilibrada para o almoço?",
            options: [
              "Arroz, feijão, frango, salada e água",
              "Apenas refrigerante",
              "Só bala e chocolate",
              "Somente batata frita",
            ],
            correctAnswer: "Arroz, feijão, frango, salada e água",
            explanation:
              "Essa opção combina alimentos de diferentes grupos e oferece energia, proteína, fibras, vitaminas e hidratação.",
          },
          {
            id: "fase-1-q7",
            difficulty: "medio",
            question:
              "Por que dizer que comida saudável é sempre sem graça é um mito?",
            options: [
              "Porque alimentos saudáveis podem ser saborosos e bem preparados",
              "Porque só comida industrializada tem sabor",
              "Porque temperos caseiros não existem",
              "Porque frutas e legumes não têm gosto",
            ],
            correctAnswer: "Porque alimentos saudáveis podem ser saborosos e bem preparados",
            explanation:
              "Comida saudável pode ser colorida, temperada e gostosa. O preparo e a variedade fazem muita diferença.",
          },
          {
            id: "fase-1-q8",
            difficulty: "medio",
            question:
              "Qual é um sinal de uma alimentação pouco variada?",
            options: [
              "Comer quase sempre os mesmos poucos alimentos",
              "Incluir frutas diferentes na semana",
              "Variar legumes no almoço",
              "Beber água ao longo do dia",
            ],
            correctAnswer: "Comer quase sempre os mesmos poucos alimentos",
            explanation:
              "Quando a pessoa come sempre poucos alimentos, pode deixar de receber nutrientes importantes.",
          },
          {
            id: "fase-1-q9",
            difficulty: "dificil",
            question:
              "Qual frase explica melhor o conceito de equilíbrio alimentar?",
            options: [
              "Priorizar boas escolhas na rotina, sem precisar buscar perfeição",
              "Eliminar todos os carboidratos para sempre",
              "Comer apenas alimentos crus",
              "Fazer uma refeição por dia para compensar exageros",
            ],
            correctAnswer:
              "Priorizar boas escolhas na rotina, sem precisar buscar perfeição",
            explanation:
              "Equilíbrio alimentar significa construir uma rotina mais saudável, respeitando cultura, preferências e possibilidades.",
          },
          {
            id: "fase-1-q10",
            difficulty: "dificil",
            question:
              "Por que nenhum alimento sozinho pode ser considerado uma solução mágica para a saúde?",
            options: [
              "Porque a saúde depende do conjunto da alimentação e dos hábitos",
              "Porque só vitaminas importam",
              "Porque água substitui todos os alimentos",
              "Porque alimentos naturais não têm nutrientes",
            ],
            correctAnswer:
              "Porque a saúde depende do conjunto da alimentação e dos hábitos",
            explanation:
              "O corpo precisa de vários nutrientes e hábitos saudáveis. Não existe um único alimento que resolva tudo sozinho.",
          },
        ],
      },
      {
        id: "fase-2",
        sectionId: "secao-1",
        order: 2,
        title: "🧺 Grupos alimentares",
        shortDescription:
          "Conheça os grupos de alimentos e entenda como cada um ajuda o corpo.",
        score: 100,
        summary: {
          quick:
            "Os alimentos podem ser organizados em grupos. Cada grupo ajuda o corpo de um jeito: energia, crescimento, proteção e funcionamento.",
          full:
            "Os grupos alimentares ajudam a entender melhor o papel dos alimentos no corpo. Frutas, verduras e legumes oferecem vitaminas, minerais, fibras e água. Cereais, raízes e tubérculos, como arroz, milho, mandioca, batata e aveia, são importantes fontes de energia. Feijões, lentilha, grão-de-bico e ervilha ajudam com proteínas vegetais, fibras e minerais. Carnes, ovos, leite, queijo e iogurte também fornecem proteínas e nutrientes importantes. Óleos, sal e açúcar podem aparecer em pequenas quantidades no preparo das comidas, mas não devem substituir alimentos de verdade. Já ultraprocessados, como refrigerantes, salgadinhos e biscoitos recheados, devem aparecer o mínimo possível.",
        },
        questions: [
          {
            id: "fase-2-q1",
            difficulty: "facil",
            question: "Qual grupo alimentar inclui maçã, banana e laranja?",
            options: ["Frutas", "Carnes", "Óleos", "Refrigerantes"],
            correctAnswer: "Frutas",
            explanation:
              "Maçã, banana e laranja são frutas e oferecem vitaminas, minerais, fibras e água.",
          },
          {
            id: "fase-2-q2",
            difficulty: "facil",
            question: "Arroz, milho, batata e mandioca são exemplos de alimentos que principalmente fornecem:",
            options: ["Energia", "Corantes artificiais", "Gás para o corpo", "Somente água"],
            correctAnswer: "Energia",
            explanation:
              "Esses alimentos são fontes de carboidratos, que ajudam a fornecer energia para o corpo.",
          },
          {
            id: "fase-2-q3",
            difficulty: "facil",
            question: "Qual destes alimentos pertence ao grupo dos feijões e leguminosas?",
            options: ["Lentilha", "Refrigerante", "Bala", "Salsicha"],
            correctAnswer: "Lentilha",
            explanation:
              "Lentilha, feijão, ervilha, grão-de-bico e soja são leguminosas.",
          },
          {
            id: "fase-2-q4",
            difficulty: "facil",
            question: "Qual opção é uma fonte de proteína?",
            options: ["Ovo", "Pirulito", "Refrigerante", "Algodão-doce"],
            correctAnswer: "Ovo",
            explanation:
              "O ovo é fonte de proteína e pode fazer parte de refeições equilibradas.",
          },
          {
            id: "fase-2-q5",
            difficulty: "medio",
            question: "Por que frutas, verduras e legumes são importantes?",
            options: [
              "Porque fornecem vitaminas, minerais e fibras",
              "Porque substituem completamente a água",
              "Porque têm sempre muito sal",
              "Porque não têm nenhuma função no corpo",
            ],
            correctAnswer: "Porque fornecem vitaminas, minerais e fibras",
            explanation:
              "Esses alimentos ajudam o corpo a funcionar melhor e contribuem para a proteção da saúde.",
          },
          {
            id: "fase-2-q6",
            difficulty: "medio",
            question: "Qual combinação é muito comum e nutritiva na alimentação brasileira?",
            options: ["Arroz com feijão", "Refrigerante com salgadinho", "Bala com chocolate", "Suco artificial com biscoito recheado"],
            correctAnswer: "Arroz com feijão",
            explanation:
              "Arroz com feijão é uma combinação tradicional que fornece energia, proteínas vegetais, fibras e minerais.",
          },
          {
            id: "fase-2-q7",
            difficulty: "medio",
            question: "Óleos, sal e açúcar devem ser usados principalmente:",
            options: [
              "Em pequenas quantidades no preparo dos alimentos",
              "Como base principal da alimentação",
              "No lugar das frutas",
              "Para substituir o almoço",
            ],
            correctAnswer: "Em pequenas quantidades no preparo dos alimentos",
            explanation:
              "Eles podem ajudar no sabor das preparações, mas devem ser usados com moderação.",
          },
          {
            id: "fase-2-q8",
            difficulty: "medio",
            question: "Qual opção apresenta alimentos de grupos diferentes?",
            options: [
              "Arroz, feijão, ovo e salada",
              "Bala, chiclete, pirulito e algodão-doce",
              "Refrigerante, refresco em pó e energético",
              "Salgadinho, biscoito recheado e refrigerante",
            ],
            correctAnswer: "Arroz, feijão, ovo e salada",
            explanation:
              "Essa opção combina cereais, leguminosas, proteína e vegetais, trazendo mais variedade.",
          },
          {
            id: "fase-2-q9",
            difficulty: "dificil",
            question: "Por que conhecer os grupos alimentares ajuda nas escolhas do dia a dia?",
            options: [
              "Porque ajuda a combinar alimentos com funções diferentes",
              "Porque ensina a comer sempre a mesma coisa",
              "Porque elimina a necessidade de beber água",
              "Porque mostra que todos os industrializados são iguais",
            ],
            correctAnswer: "Porque ajuda a combinar alimentos com funções diferentes",
            explanation:
              "Ao entender os grupos, fica mais fácil montar refeições variadas e equilibradas.",
          },
          {
            id: "fase-2-q10",
            difficulty: "dificil",
            question:
              "Qual alternativa diferencia melhor alimentos naturais de ultraprocessados?",
            options: [
              "Naturais vêm de plantas ou animais com pouca alteração; ultraprocessados passam por muitas etapas industriais",
              "Naturais sempre vêm em pacote colorido; ultraprocessados sempre vêm da feira",
              "Naturais não têm nutrientes; ultraprocessados têm todos os nutrientes",
              "Naturais são sempre líquidos; ultraprocessados são sempre sólidos",
            ],
            correctAnswer:
              "Naturais vêm de plantas ou animais com pouca alteração; ultraprocessados passam por muitas etapas industriais",
            explanation:
              "Alimentos in natura ou minimamente processados são mais próximos do alimento original; ultraprocessados são formulações industriais.",
          },
        ],
      },
      {
        id: "fase-3",
        sectionId: "secao-1",
        order: 3,
        title: "🥗 Montando um prato equilibrado",
        shortDescription:
          "Aprenda a montar um prato colorido e completo usando alimentos do dia a dia.",
        score: 100,
        summary: {
          quick:
            "Um prato equilibrado combina alimentos que dão energia, ajudam no crescimento e protegem o corpo.",
          full:
            "Montar um prato equilibrado é como montar um time: cada alimento tem uma função. Uma parte do prato pode ter verduras e legumes, que oferecem fibras, vitaminas e minerais. Outra parte pode ter alimentos que dão energia, como arroz, batata, mandioca, milho ou macarrão. Também é importante incluir fontes de proteína, como feijão, ovo, frango, peixe, carne, lentilha ou grão-de-bico. Quanto mais colorido e variado o prato, maior a chance de receber nutrientes diferentes. Não precisa ser perfeito todos os dias. O importante é aprender a fazer boas combinações na maior parte das refeições.",
        },
        questions: [
          {
            id: "fase-3-q1",
            difficulty: "facil",
            question: "O que um prato equilibrado deve ter?",
            options: [
              "Alimentos variados com funções diferentes",
              "Apenas doces",
              "Somente refrigerante",
              "Só um tipo de alimento todos os dias",
            ],
            correctAnswer: "Alimentos variados com funções diferentes",
            explanation:
              "Um prato equilibrado combina alimentos que oferecem energia, proteínas, fibras, vitaminas e minerais.",
          },
          {
            id: "fase-3-q2",
            difficulty: "facil",
            question: "Qual alimento pode fazer parte da parte energética do prato?",
            options: ["Arroz", "Bala", "Refrigerante", "Chiclete"],
            correctAnswer: "Arroz",
            explanation:
              "Arroz é fonte de carboidratos e ajuda a fornecer energia para o corpo.",
          },
          {
            id: "fase-3-q3",
            difficulty: "facil",
            question: "Qual opção ajuda a deixar o prato mais colorido e nutritivo?",
            options: ["Legumes e verduras", "Apenas sal", "Refrigerante", "Balas coloridas"],
            correctAnswer: "Legumes e verduras",
            explanation:
              "Legumes e verduras deixam o prato mais colorido e fornecem fibras, vitaminas e minerais.",
          },
          {
            id: "fase-3-q4",
            difficulty: "facil",
            question: "Qual destes alimentos é uma fonte de proteína?",
            options: ["Feijão", "Pirulito", "Refrigerante", "Refresco em pó"],
            correctAnswer: "Feijão",
            explanation:
              "O feijão é uma leguminosa que fornece proteína vegetal, fibras e minerais.",
          },
          {
            id: "fase-3-q5",
            difficulty: "medio",
            question: "Qual prato parece mais equilibrado?",
            options: [
              "Arroz, feijão, ovo, cenoura e alface",
              "Só macarrão instantâneo",
              "Biscoito recheado com refrigerante",
              "Apenas batata frita",
            ],
            correctAnswer: "Arroz, feijão, ovo, cenoura e alface",
            explanation:
              "Esse prato tem alimentos de diferentes grupos, oferecendo energia, proteína, fibras e micronutrientes.",
          },
          {
            id: "fase-3-q6",
            difficulty: "medio",
            question: "Por que se fala em prato colorido?",
            options: [
              "Porque cores diferentes podem indicar nutrientes variados",
              "Porque corante artificial é sempre saudável",
              "Porque o prato precisa ter doces coloridos",
              "Porque alimentos sem cor não podem ser comidos",
            ],
            correctAnswer: "Porque cores diferentes podem indicar nutrientes variados",
            explanation:
              "Frutas, verduras e legumes de cores diferentes podem oferecer diferentes vitaminas, minerais e compostos importantes.",
          },
          {
            id: "fase-3-q7",
            difficulty: "medio",
            question: "Na ideia do prato equilibrado, verduras e legumes geralmente ajudam mais com:",
            options: ["Fibras, vitaminas e minerais", "Apenas açúcar", "Corantes artificiais", "Somente gordura"],
            correctAnswer: "Fibras, vitaminas e minerais",
            explanation:
              "Verduras e legumes são importantes para o funcionamento do corpo e ajudam na saúde do intestino.",
          },
          {
            id: "fase-3-q8",
            difficulty: "medio",
            question: "Qual é uma boa estratégia para melhorar o prato aos poucos?",
            options: [
              "Adicionar uma salada ou legume a uma refeição que já existe",
              "Parar de comer todas as refeições",
              "Trocar água por refrigerante",
              "Comer sempre só um alimento",
            ],
            correctAnswer: "Adicionar uma salada ou legume a uma refeição que já existe",
            explanation:
              "Pequenas mudanças são mais fáceis de manter e podem melhorar a qualidade da alimentação.",
          },
          {
            id: "fase-3-q9",
            difficulty: "dificil",
            question:
              "Por que montar um prato equilibrado não significa copiar sempre o mesmo modelo?",
            options: [
              "Porque diferentes culturas e famílias têm combinações saudáveis diferentes",
              "Porque só existe um prato saudável no mundo",
              "Porque todos devem comer exatamente igual",
              "Porque variar alimentos faz mal",
            ],
            correctAnswer:
              "Porque diferentes culturas e famílias têm combinações saudáveis diferentes",
            explanation:
              "A alimentação saudável deve respeitar cultura, rotina, gosto, acesso aos alimentos e variedade.",
          },
          {
            id: "fase-3-q10",
            difficulty: "dificil",
            question:
              "Qual alternativa explica melhor a frase: 'o prato é como um time'?",
            options: [
              "Cada alimento tem uma função e juntos ajudam melhor o corpo",
              "Todos os alimentos têm exatamente o mesmo papel",
              "Só um alimento precisa jogar sozinho",
              "Quanto menos variedade, melhor o time",
            ],
            correctAnswer: "Cada alimento tem uma função e juntos ajudam melhor o corpo",
            explanation:
              "Assim como em um time, alimentos diferentes se complementam para dar energia, construir tecidos e regular o corpo.",
          },
        ],
      },
    ],
  },
  {
    id: "secao-2",
    title: "💪 Nutrientes que dão força ao corpo",
    description:
      "Descubra para que servem carboidratos, proteínas, vitaminas, minerais e fibras.",
    phases: [
      {
        id: "fase-4",
        sectionId: "secao-2",
        order: 4,
        title: "⚡ Carboidratos: energia para o dia",
        shortDescription:
          "Entenda por que os carboidratos não são vilões e como eles dão energia.",
        score: 100,
        summary: {
          quick:
            "Carboidratos são fontes de energia para estudar, pensar, brincar, correr e realizar atividades do dia.",
          full:
            "Carboidratos são nutrientes que o corpo usa como uma das principais fontes de energia. Eles aparecem em alimentos como arroz, milho, pão, macarrão, batata, mandioca, aveia, frutas e feijões. O cérebro também precisa de energia para pensar, aprender e prestar atenção. O problema não é o carboidrato em si, mas a qualidade e o excesso de certas escolhas. Alimentos como arroz, aveia, mandioca, batata e frutas podem fazer parte de uma boa rotina alimentar. Já refrigerantes, doces e biscoitos recheados também têm açúcar, mas costumam oferecer pouca saciedade e poucos nutrientes. O segredo é escolher boas fontes e combinar com proteínas, fibras, verduras, legumes e água.",
        },
        questions: [
          {
            id: "fase-4-q1",
            difficulty: "facil",
            question: "Qual é uma função importante dos carboidratos?",
            options: ["Fornecer energia", "Substituir a água", "Impedir o crescimento", "Apagar a memória"],
            correctAnswer: "Fornecer energia",
            explanation:
              "Carboidratos são uma das principais fontes de energia para o corpo e para o cérebro.",
          },
          {
            id: "fase-4-q2",
            difficulty: "facil",
            question: "Qual alimento é fonte de carboidrato?",
            options: ["Mandioca", "Água", "Sal", "Corante"],
            correctAnswer: "Mandioca",
            explanation:
              "Mandioca é uma raiz rica em carboidratos e pode fazer parte de refeições equilibradas.",
          },
          {
            id: "fase-4-q3",
            difficulty: "facil",
            question: "O cérebro usa energia para:",
            options: ["Pensar e aprender", "Parar de funcionar", "Trocar água por refrigerante", "Eliminar a necessidade de dormir"],
            correctAnswer: "Pensar e aprender",
            explanation:
              "Pensar, estudar e prestar atenção também gastam energia.",
          },
          {
            id: "fase-4-q4",
            difficulty: "facil",
            question: "Qual opção é uma fonte de carboidrato mais interessante para a rotina?",
            options: ["Aveia", "Refrigerante", "Bala", "Pirulito"],
            correctAnswer: "Aveia",
            explanation:
              "A aveia fornece carboidratos e também fibras, sendo uma opção melhor para a rotina.",
          },
          {
            id: "fase-4-q5",
            difficulty: "medio",
            question: "Por que carboidrato não deve ser tratado sempre como vilão?",
            options: [
              "Porque ele pode fornecer energia e fazer parte de uma refeição equilibrada",
              "Porque todos os carboidratos são doces",
              "Porque carboidrato substitui proteína",
              "Porque só refrigerante tem carboidrato",
            ],
            correctAnswer:
              "Porque ele pode fornecer energia e fazer parte de uma refeição equilibrada",
            explanation:
              "Carboidratos aparecem em vários alimentos importantes. O mais importante é qualidade, quantidade e combinação.",
          },
          {
            id: "fase-4-q6",
            difficulty: "medio",
            question: "Qual comparação está correta?",
            options: [
              "Arroz e batata podem fazer parte de refeições; refrigerante deve ser evitado na rotina",
              "Refrigerante é sempre melhor que arroz",
              "Batata não tem energia",
              "Todo carboidrato é igual em nutrientes",
            ],
            correctAnswer:
              "Arroz e batata podem fazer parte de refeições; refrigerante deve ser evitado na rotina",
            explanation:
              "Fontes de carboidrato como arroz e batata podem acompanhar alimentos nutritivos. Refrigerante tem açúcar e poucos nutrientes.",
          },
          {
            id: "fase-4-q7",
            difficulty: "medio",
            question: "Qual lanche combina melhor carboidrato com outros nutrientes?",
            options: [
              "Pão com ovo e uma fruta",
              "Somente refrigerante",
              "Apenas bala",
              "Suco artificial com salgadinho",
            ],
            correctAnswer: "Pão com ovo e uma fruta",
            explanation:
              "Esse lanche combina energia, proteína, vitaminas, minerais e fibras.",
          },
          {
            id: "fase-4-q8",
            difficulty: "medio",
            question: "Qual alimento fornece carboidratos e também fibras?",
            options: ["Feijão", "Refrigerante", "Açúcar refinado", "Bala"],
            correctAnswer: "Feijão",
            explanation:
              "O feijão tem carboidratos, proteínas vegetais, fibras e minerais.",
          },
          {
            id: "fase-4-q9",
            difficulty: "dificil",
            question:
              "Por que a qualidade da fonte de carboidrato importa?",
            options: [
              "Porque algumas fontes também oferecem fibras, vitaminas e minerais",
              "Porque carboidratos de frutas não têm nenhum nutriente",
              "Porque todas as fontes têm exatamente o mesmo efeito",
              "Porque só doces alimentam o cérebro",
            ],
            correctAnswer:
              "Porque algumas fontes também oferecem fibras, vitaminas e minerais",
            explanation:
              "Carboidratos de alimentos como frutas, aveia, arroz, feijão e mandioca podem vir acompanhados de nutrientes importantes.",
          },
          {
            id: "fase-4-q10",
            difficulty: "dificil",
            question:
              "Qual escolha mostra melhor equilíbrio no consumo de carboidratos?",
            options: [
              "Comer arroz com feijão, legumes e uma fonte de proteína",
              "Comer apenas açúcar para ter energia rápida",
              "Eliminar todos os carboidratos sem orientação",
              "Trocar todas as refeições por refrigerante",
            ],
            correctAnswer:
              "Comer arroz com feijão, legumes e uma fonte de proteína",
            explanation:
              "O equilíbrio está em combinar fontes de energia com alimentos que fornecem proteínas, fibras e micronutrientes.",
          },
        ],
      },
      {
        id: "fase-5",
        sectionId: "secao-2",
        order: 5,
        title: "💪 Proteínas: construção e crescimento",
        shortDescription:
          "Veja como as proteínas ajudam músculos, crescimento e recuperação do corpo.",
        score: 100,
        summary: {
          quick:
            "Proteínas ajudam no crescimento, na formação dos músculos, na recuperação do corpo e em várias funções importantes.",
          full:
            "Proteínas são nutrientes importantes para construir e reparar partes do corpo. Elas ajudam no crescimento de crianças e adolescentes, na formação dos músculos, na recuperação depois de atividades e no funcionamento geral do organismo. Existem fontes animais, como ovos, leite, iogurte, queijo, frango, peixe e carnes. Também existem fontes vegetais, como feijão, lentilha, grão-de-bico, ervilha e soja. Uma alimentação equilibrada não precisa depender de exageros. O importante é incluir boas fontes de proteína ao longo da rotina, junto com carboidratos, frutas, verduras, legumes, fibras e água.",
        },
        questions: [
          {
            id: "fase-5-q1",
            difficulty: "facil",
            question: "Qual é uma função das proteínas?",
            options: ["Ajudar no crescimento e na construção do corpo", "Substituir toda a água", "Impedir a energia", "Transformar comida em brinquedo"],
            correctAnswer: "Ajudar no crescimento e na construção do corpo",
            explanation:
              "Proteínas participam da construção e reparação de tecidos, como músculos e outras partes do corpo.",
          },
          {
            id: "fase-5-q2",
            difficulty: "facil",
            question: "Qual destes alimentos é fonte de proteína?",
            options: ["Ovo", "Refrigerante", "Bala", "Pirulito"],
            correctAnswer: "Ovo",
            explanation:
              "O ovo é uma fonte de proteína e pode fazer parte de uma alimentação equilibrada.",
          },
          {
            id: "fase-5-q3",
            difficulty: "facil",
            question: "Qual opção é uma proteína vegetal?",
            options: ["Feijão", "Frango", "Peixe", "Queijo"],
            correctAnswer: "Feijão",
            explanation:
              "Feijão é uma leguminosa e fornece proteína vegetal, fibras e minerais.",
          },
          {
            id: "fase-5-q4",
            difficulty: "facil",
            question: "Proteínas são importantes especialmente para jovens porque ajudam:",
            options: ["No crescimento e desenvolvimento", "A trocar água por refrigerante", "A não precisar dormir", "A eliminar frutas do prato"],
            correctAnswer: "No crescimento e desenvolvimento",
            explanation:
              "Crianças e adolescentes estão em fase de crescimento, por isso precisam de uma alimentação nutritiva.",
          },
          {
            id: "fase-5-q5",
            difficulty: "medio",
            question: "Qual refeição tem uma boa fonte de proteína?",
            options: [
              "Arroz, feijão, frango e salada",
              "Apenas refrigerante",
              "Bala com pirulito",
              "Só salgadinho de pacote",
            ],
            correctAnswer: "Arroz, feijão, frango e salada",
            explanation:
              "Feijão e frango fornecem proteínas, e a refeição também tem energia, fibras e micronutrientes.",
          },
          {
            id: "fase-5-q6",
            difficulty: "medio",
            question: "É possível obter proteína sem comer carne em todas as refeições?",
            options: [
              "Sim, alimentos como feijão, lentilha e grão-de-bico também ajudam",
              "Não, só carne tem proteína",
              "Não, proteína só existe em salgadinhos",
              "Sim, refrigerante tem muita proteína",
            ],
            correctAnswer:
              "Sim, alimentos como feijão, lentilha e grão-de-bico também ajudam",
            explanation:
              "Leguminosas são boas fontes vegetais de proteína e fazem parte de várias refeições saudáveis.",
          },
          {
            id: "fase-5-q7",
            difficulty: "medio",
            question: "Qual combinação tem proteína animal e vegetal?",
            options: [
              "Ovo e feijão",
              "Refrigerante e bala",
              "Salgadinho e refresco em pó",
              "Pirulito e chiclete",
            ],
            correctAnswer: "Ovo e feijão",
            explanation:
              "Ovo é fonte animal de proteína, e feijão é fonte vegetal.",
          },
          {
            id: "fase-5-q8",
            difficulty: "medio",
            question: "Proteína deve aparecer na alimentação junto com:",
            options: [
              "Outros grupos, como carboidratos, verduras, frutas e água",
              "Somente refrigerante",
              "Apenas doces",
              "Nada, porque proteína sozinha basta",
            ],
            correctAnswer:
              "Outros grupos, como carboidratos, verduras, frutas e água",
            explanation:
              "O corpo precisa de vários nutrientes. Proteínas são importantes, mas não substituem todos os outros grupos.",
          },
          {
            id: "fase-5-q9",
            difficulty: "dificil",
            question: "Por que exagerar em apenas um nutriente não é uma boa estratégia?",
            options: [
              "Porque o corpo precisa de equilíbrio entre vários nutrientes",
              "Porque só proteína tem energia",
              "Porque vitaminas não servem para nada",
              "Porque água atrapalha os músculos",
            ],
            correctAnswer: "Porque o corpo precisa de equilíbrio entre vários nutrientes",
            explanation:
              "Uma boa alimentação combina proteínas, carboidratos, gorduras de qualidade, vitaminas, minerais, fibras e água.",
          },
          {
            id: "fase-5-q10",
            difficulty: "dificil",
            question:
              "Qual alternativa explica melhor a importância da proteína após atividades físicas ou brincadeiras intensas?",
            options: [
              "Ela participa da recuperação e construção dos tecidos do corpo",
              "Ela substitui completamente o sono",
              "Ela elimina a necessidade de beber água",
              "Ela impede o corpo de usar energia",
            ],
            correctAnswer:
              "Ela participa da recuperação e construção dos tecidos do corpo",
            explanation:
              "Proteínas ajudam na manutenção e recuperação dos tecidos, mas devem estar dentro de uma alimentação equilibrada.",
          },
        ],
      },
      {
        id: "fase-6",
        sectionId: "secao-2",
        order: 6,
        title: "🌈 Vitaminas, minerais e fibras",
        shortDescription:
          "Conheça nutrientes que regulam o corpo e ajudam na proteção da saúde.",
        score: 100,
        summary: {
          quick:
            "Vitaminas, minerais e fibras ajudam o corpo a funcionar bem, protegendo ossos, sangue, intestino, visão e imunidade.",
          full:
            "Vitaminas e minerais são micronutrientes: o corpo precisa deles em pequenas quantidades, mas eles são muito importantes. Eles ajudam no funcionamento dos olhos, ossos, sangue, pele, músculos, cérebro e sistema de defesa do corpo. Frutas, verduras, legumes, feijões, leite, ovos e outros alimentos naturais podem oferecer diferentes vitaminas e minerais. As fibras ajudam o intestino a funcionar melhor, aumentam a sensação de saciedade e aparecem em frutas, verduras, legumes, feijões, aveia e alimentos integrais. Comer alimentos coloridos e variados aumenta a chance de receber nutrientes diferentes.",
        },
        questions: [
          {
            id: "fase-6-q1",
            difficulty: "facil",
            question: "Onde encontramos muitas vitaminas e minerais?",
            options: ["Frutas, verduras e legumes", "Refrigerantes", "Balas", "Chicletes"],
            correctAnswer: "Frutas, verduras e legumes",
            explanation:
              "Frutas, verduras e legumes são boas fontes de vitaminas, minerais, fibras e água.",
          },
          {
            id: "fase-6-q2",
            difficulty: "facil",
            question: "As fibras ajudam principalmente:",
            options: ["O funcionamento do intestino", "A trocar água por refrigerante", "A retirar todos os nutrientes", "A impedir a digestão"],
            correctAnswer: "O funcionamento do intestino",
            explanation:
              "Fibras ajudam o intestino e também contribuem para a saciedade.",
          },
          {
            id: "fase-6-q3",
            difficulty: "facil",
            question: "Qual alimento é fonte de fibras?",
            options: ["Feijão", "Refrigerante", "Bala", "Pirulito"],
            correctAnswer: "Feijão",
            explanation:
              "Feijão fornece fibras, proteína vegetal e minerais.",
          },
          {
            id: "fase-6-q4",
            difficulty: "facil",
            question: "Comer alimentos coloridos pode ajudar porque:",
            options: [
              "Cores diferentes podem indicar nutrientes diferentes",
              "Todo alimento colorido artificialmente é saudável",
              "Só alimentos verdes têm nutrientes",
              "Cor não tem nenhuma relação com variedade",
            ],
            correctAnswer: "Cores diferentes podem indicar nutrientes diferentes",
            explanation:
              "Variar as cores de frutas, verduras e legumes ajuda a variar os nutrientes.",
          },
          {
            id: "fase-6-q5",
            difficulty: "medio",
            question: "Qual opção tem mais chance de oferecer fibras?",
            options: [
              "Mamão, feijão e aveia",
              "Refrigerante e bala",
              "Refresco em pó e pirulito",
              "Salgadinho e refrigerante",
            ],
            correctAnswer: "Mamão, feijão e aveia",
            explanation:
              "Mamão, feijão e aveia são alimentos que podem contribuir para a ingestão de fibras.",
          },
          {
            id: "fase-6-q6",
            difficulty: "medio",
            question: "Por que vitaminas e minerais são chamados de micronutrientes?",
            options: [
              "Porque o corpo precisa deles em pequenas quantidades, mas eles são importantes",
              "Porque são pequenos alimentos",
              "Porque não têm função",
              "Porque só aparecem em doces",
            ],
            correctAnswer:
              "Porque o corpo precisa deles em pequenas quantidades, mas eles são importantes",
            explanation:
              "Mesmo em pequenas quantidades, vitaminas e minerais participam de funções essenciais.",
          },
          {
            id: "fase-6-q7",
            difficulty: "medio",
            question: "Qual hábito ajuda a consumir diferentes vitaminas e minerais?",
            options: [
              "Variar frutas, verduras, legumes e feijões",
              "Comer só biscoito todos os dias",
              "Evitar todos os vegetais",
              "Beber apenas refrigerante",
            ],
            correctAnswer: "Variar frutas, verduras, legumes e feijões",
            explanation:
              "A variedade aumenta a chance de receber nutrientes diferentes.",
          },
          {
            id: "fase-6-q8",
            difficulty: "medio",
            question: "As fibras também podem ajudar na saciedade. Isso significa que elas:",
            options: [
              "Podem ajudar a pessoa a se sentir satisfeita por mais tempo",
              "Fazem a pessoa nunca mais sentir fome",
              "Substituem todas as proteínas",
              "Devem ser evitadas por todos",
            ],
            correctAnswer: "Podem ajudar a pessoa a se sentir satisfeita por mais tempo",
            explanation:
              "Alimentos ricos em fibras costumam ajudar na sensação de saciedade e no funcionamento intestinal.",
          },
          {
            id: "fase-6-q9",
            difficulty: "dificil",
            question:
              "Qual alternativa mostra melhor a relação entre alimentação variada e micronutrientes?",
            options: [
              "Quanto mais variedade de alimentos naturais, maior a chance de obter vitaminas e minerais diferentes",
              "Comer sempre o mesmo alimento garante todos os micronutrientes",
              "Micronutrientes só existem em suplementos",
              "Vitaminas e minerais não aparecem em alimentos",
            ],
            correctAnswer:
              "Quanto mais variedade de alimentos naturais, maior a chance de obter vitaminas e minerais diferentes",
            explanation:
              "Nenhum alimento concentra todos os nutrientes. A variedade é uma estratégia simples e importante.",
          },
          {
            id: "fase-6-q10",
            difficulty: "dificil",
            question:
              "Por que é melhor obter fibras de alimentos como frutas, feijões e aveia do que depender só de produtos industrializados com 'fibra adicionada'?",
            options: [
              "Porque alimentos naturais trazem fibras junto com outros nutrientes importantes",
              "Porque produtos industrializados nunca têm embalagem",
              "Porque frutas não têm vitaminas",
              "Porque feijão não tem nenhum nutriente",
            ],
            correctAnswer:
              "Porque alimentos naturais trazem fibras junto com outros nutrientes importantes",
            explanation:
              "Alimentos naturais oferecem um conjunto de nutrientes, não apenas um componente isolado.",
          },
        ],
      },
    ],
  },
  {
    id: "secao-3",
    title: "⭐ Hábitos saudáveis no dia a dia",
    description:
      "Aprenda sobre hidratação, ultraprocessados, açúcar, sal, lanches e rotina.",
    phases: [
      {
        id: "fase-7",
        sectionId: "secao-3",
        order: 7,
        title: "💧 Hidratação: a importância da água",
        shortDescription:
          "Descubra por que beber água ajuda no corpo, na atenção e na disposição.",
        score: 100,
        summary: {
          quick:
            "Beber água ajuda o corpo a funcionar bem, melhora a hidratação e pode contribuir para atenção, disposição e saúde.",
          full:
            "A água participa de muitas funções do corpo. Ela ajuda na circulação, na digestão, no controle da temperatura, no funcionamento dos músculos, dos rins e do cérebro. Quando a pessoa bebe pouca água, pode sentir sede, boca seca, cansaço, dor de cabeça, dificuldade de concentração e perceber a urina mais escura. Refrigerantes, energéticos e sucos artificiais não substituem a água como melhor escolha de hidratação. Levar uma garrafinha para a escola, beber água ao acordar, nas refeições e após brincar ou praticar esportes são atitudes simples. Frutas com bastante água, como melancia, laranja e melão, também ajudam, mas a água continua sendo essencial.",
        },
        questions: [
          {
            id: "fase-7-q1",
            difficulty: "facil",
            question: "Qual bebida é a melhor escolha para hidratação no dia a dia?",
            options: ["Água", "Refrigerante", "Energético", "Refresco em pó"],
            correctAnswer: "Água",
            explanation:
              "A água hidrata sem açúcar, corantes ou cafeína e participa de várias funções do corpo.",
          },
          {
            id: "fase-7-q2",
            difficulty: "facil",
            question: "Qual pode ser um sinal de que a pessoa bebeu pouca água?",
            options: ["Urina muito escura", "Cabelo mudando de cor", "Unha brilhando", "Vontade de estudar sempre"],
            correctAnswer: "Urina muito escura",
            explanation:
              "Urina muito escura pode ser um sinal de pouca hidratação.",
          },
          {
            id: "fase-7-q3",
            difficulty: "facil",
            question: "A água ajuda o corpo a:",
            options: ["Controlar a temperatura e funcionar melhor", "Ficar sem nutrientes", "Parar a digestão", "Eliminar a necessidade de comer"],
            correctAnswer: "Controlar a temperatura e funcionar melhor",
            explanation:
              "A água participa do controle da temperatura, circulação, digestão e outras funções.",
          },
          {
            id: "fase-7-q4",
            difficulty: "facil",
            question: "Qual atitude ajuda a beber mais água na escola?",
            options: ["Levar uma garrafinha", "Levar só refrigerante", "Evitar beber o dia todo", "Beber apenas quando sentir muita dor"],
            correctAnswer: "Levar uma garrafinha",
            explanation:
              "Ter água por perto facilita lembrar de beber ao longo do dia.",
          },
          {
            id: "fase-7-q5",
            difficulty: "medio",
            question: "Por que refrigerante não substitui a água?",
            options: [
              "Porque geralmente tem açúcar ou aditivos e não deve ser a principal fonte de hidratação",
              "Porque refrigerante é igual à água",
              "Porque água só serve para plantas",
              "Porque refrigerante não é líquido",
            ],
            correctAnswer:
              "Porque geralmente tem açúcar ou aditivos e não deve ser a principal fonte de hidratação",
            explanation:
              "A água é a escolha principal para hidratação. Bebidas adoçadas devem ser limitadas.",
          },
          {
            id: "fase-7-q6",
            difficulty: "medio",
            question: "Em quais momentos pode ser importante beber água?",
            options: [
              "Ao acordar, nas refeições e depois de brincar ou praticar esporte",
              "Somente uma vez por semana",
              "Apenas quando tomar refrigerante",
              "Nunca durante o calor",
            ],
            correctAnswer:
              "Ao acordar, nas refeições e depois de brincar ou praticar esporte",
            explanation:
              "A hidratação deve acontecer ao longo do dia, especialmente em calor e atividades físicas.",
          },
          {
            id: "fase-7-q7",
            difficulty: "medio",
            question: "Qual fruta pode ajudar na hidratação por ter bastante água?",
            options: ["Melancia", "Biscoito recheado", "Salgadinho", "Chocolate"],
            correctAnswer: "Melancia",
            explanation:
              "Melancia tem bastante água e pode ajudar, mas não substitui totalmente o hábito de beber água.",
          },
          {
            id: "fase-7-q8",
            difficulty: "medio",
            question: "Beber pouca água pode atrapalhar:",
            options: [
              "A disposição e a concentração",
              "A cor do uniforme",
              "O tamanho da mochila",
              "O funcionamento do lápis",
            ],
            correctAnswer: "A disposição e a concentração",
            explanation:
              "A desidratação pode causar cansaço, dor de cabeça e dificuldade de concentração.",
          },
          {
            id: "fase-7-q9",
            difficulty: "dificil",
            question:
              "Por que bebidas com cafeína, como alguns energéticos, não são boas opções para crianças e jovens?",
            options: [
              "Porque podem atrapalhar sono e não devem substituir água",
              "Porque são iguais a frutas",
              "Porque sempre hidratam melhor que água",
              "Porque eliminam a necessidade de refeições",
            ],
            correctAnswer: "Porque podem atrapalhar sono e não devem substituir água",
            explanation:
              "Bebidas com cafeína e muito açúcar não são recomendadas como rotina para crianças e adolescentes.",
          },
          {
            id: "fase-7-q10",
            difficulty: "dificil",
            question:
              "Qual alternativa mostra uma estratégia realista para melhorar a hidratação?",
            options: [
              "Criar lembretes simples, levar garrafinha e beber água ao longo do dia",
              "Esperar sentir muita sede sempre",
              "Trocar toda água por refrigerante zero",
              "Beber água só no fim de semana",
            ],
            correctAnswer:
              "Criar lembretes simples, levar garrafinha e beber água ao longo do dia",
            explanation:
              "Pequenas estratégias ajudam a transformar a hidratação em hábito.",
          },
        ],
      },
      {
        id: "fase-8",
        sectionId: "secao-3",
        order: 8,
        title: "🧂 Açúcar, sal e ultraprocessados",
        shortDescription:
          "Aprenda a reconhecer alimentos ultraprocessados e fazer escolhas mais conscientes.",
        score: 100,
        summary: {
          quick:
            "Ultraprocessados, doces, salgadinhos e refrigerantes podem aparecer em momentos especiais, mas não devem ser a base da alimentação.",
          full:
            "Alimentos ultraprocessados geralmente passam por muitas etapas industriais e costumam ter longas listas de ingredientes, incluindo corantes, aromatizantes, emulsificantes, muito açúcar, sal e gorduras. Exemplos comuns são refrigerantes, salgadinhos de pacote, biscoitos recheados, macarrão instantâneo, nuggets, salsichas, bebidas adoçadas e doces industrializados. O problema não é comer um doce em uma festa, mas transformar esses produtos em parte principal da rotina. O excesso de açúcar pode prejudicar os dentes e aumentar o consumo de calorias sem trazer muitos nutrientes. O excesso de sal pode prejudicar a saúde com o tempo. Uma boa estratégia é preferir comida de verdade na rotina e deixar ultraprocessados para situações raras.",
        },
        questions: [
          {
            id: "fase-8-q1",
            difficulty: "facil",
            question: "Qual destes é um exemplo de alimento ultraprocessado?",
            options: ["Biscoito recheado", "Banana", "Arroz", "Feijão"],
            correctAnswer: "Biscoito recheado",
            explanation:
              "Biscoito recheado costuma ser ultraprocessado e ter açúcar, gorduras e aditivos.",
          },
          {
            id: "fase-8-q2",
            difficulty: "facil",
            question: "Qual bebida deve ser evitada como hábito diário?",
            options: ["Refrigerante", "Água", "Água filtrada", "Água com rodelas de limão"],
            correctAnswer: "Refrigerante",
            explanation:
              "Refrigerantes costumam ter açúcar ou adoçantes e não devem substituir a água na rotina.",
          },
          {
            id: "fase-8-q3",
            difficulty: "facil",
            question: "O excesso de açúcar pode prejudicar principalmente:",
            options: ["Os dentes e a saúde", "A cor da mochila", "O tamanho do prato", "A letra do caderno"],
            correctAnswer: "Os dentes e a saúde",
            explanation:
              "O consumo frequente de açúcar pode contribuir para cáries e outros problemas de saúde.",
          },
          {
            id: "fase-8-q4",
            difficulty: "facil",
            question: "Qual opção combina mais com 'comida de verdade'?",
            options: ["Arroz, feijão, ovo e salada", "Refrigerante com salgadinho", "Biscoito recheado com refresco", "Macarrão instantâneo com energético"],
            correctAnswer: "Arroz, feijão, ovo e salada",
            explanation:
              "Comida de verdade é baseada em alimentos in natura ou minimamente processados e preparações culinárias.",
          },
          {
            id: "fase-8-q5",
            difficulty: "medio",
            question: "Qual pista no rótulo pode indicar um ultraprocessado?",
            options: [
              "Lista muito longa com ingredientes pouco conhecidos",
              "Ter apenas um ingrediente natural",
              "Ser uma fruta com casca",
              "Ser um alimento comprado na feira",
            ],
            correctAnswer: "Lista muito longa com ingredientes pouco conhecidos",
            explanation:
              "Muitos ultraprocessados têm vários aditivos e ingredientes que não usamos em receitas caseiras.",
          },
          {
            id: "fase-8-q6",
            difficulty: "medio",
            question: "Qual frase mostra equilíbrio sobre doces?",
            options: [
              "Podem aparecer em ocasiões especiais, mas não devem ser a base da rotina",
              "Devem substituir frutas todos os dias",
              "Nunca podem existir em festa",
              "São sempre melhores que comida caseira",
            ],
            correctAnswer:
              "Podem aparecer em ocasiões especiais, mas não devem ser a base da rotina",
            explanation:
              "O foco é a rotina. O consumo ocasional é diferente do consumo diário e frequente.",
          },
          {
            id: "fase-8-q7",
            difficulty: "medio",
            question: "Por que salgadinhos de pacote devem ser limitados?",
            options: [
              "Porque costumam ter muito sal, gordura e aditivos",
              "Porque são frutas secas",
              "Porque têm sempre muita fibra natural",
              "Porque substituem verduras perfeitamente",
            ],
            correctAnswer: "Porque costumam ter muito sal, gordura e aditivos",
            explanation:
              "Salgadinhos de pacote geralmente são ultraprocessados e têm composição nutricional ruim.",
          },
          {
            id: "fase-8-q8",
            difficulty: "medio",
            question: "Qual troca é mais saudável para a rotina?",
            options: [
              "Trocar refrigerante por água na maioria dos dias",
              "Trocar água por refrigerante",
              "Trocar frutas por balas",
              "Trocar almoço por biscoito recheado",
            ],
            correctAnswer: "Trocar refrigerante por água na maioria dos dias",
            explanation:
              "A água é a principal escolha para hidratação e ajuda a reduzir bebidas adoçadas.",
          },
          {
            id: "fase-8-q9",
            difficulty: "dificil",
            question:
              "Por que ultraprocessados podem fazer a pessoa comer mais do que percebe?",
            options: [
              "Porque costumam ser muito saborosos, práticos e pouco saciantes",
              "Porque sempre têm mais fibras que feijão",
              "Porque são iguais a frutas",
              "Porque precisam ser mastigados por horas",
            ],
            correctAnswer:
              "Porque costumam ser muito saborosos, práticos e pouco saciantes",
            explanation:
              "Muitos ultraprocessados são feitos para serem muito atraentes e podem favorecer o consumo excessivo.",
          },
          {
            id: "fase-8-q10",
            difficulty: "dificil",
            question:
              "Qual alternativa explica melhor a diferença entre alimento processado e ultraprocessado?",
            options: [
              "Processado costuma ser uma versão modificada do alimento; ultraprocessado é uma formulação industrial com muitos ingredientes",
              "Processado é sempre fruta fresca; ultraprocessado é sempre água",
              "Processado nunca tem sal; ultraprocessado nunca tem embalagem",
              "Não existe diferença entre eles",
            ],
            correctAnswer:
              "Processado costuma ser uma versão modificada do alimento; ultraprocessado é uma formulação industrial com muitos ingredientes",
            explanation:
              "Alimentos processados são mais simples; ultraprocessados passam por muitas etapas industriais e têm vários aditivos.",
          },
        ],
      },
      {
        id: "fase-9",
        sectionId: "secao-3",
        order: 9,
        title: "🎒 Lanches inteligentes e rotina saudável",
        shortDescription:
          "Aprenda opções simples de lanche e como organizar melhor a rotina alimentar.",
        score: 100,
        summary: {
          quick:
            "Um bom lanche ajuda a manter energia entre as refeições e pode ser simples, barato, gostoso e nutritivo.",
          full:
            "Lanches inteligentes não precisam ser caros nem complicados. Eles ajudam a manter energia entre as refeições e podem evitar que a pessoa chegue com muita fome na próxima refeição. Boas opções incluem fruta, pão com ovo, iogurte natural, vitamina de fruta, milho, tapioca, queijo, sanduíche simples, bolo caseiro com menos açúcar, castanhas em pequena quantidade e água. O lanche ideal depende da rotina, da fome, do acesso aos alimentos e do horário. Organização ajuda muito: levar uma fruta, uma garrafinha de água ou combinar o lanche com a família já melhora o dia. Uma rotina saudável também envolve café da manhã, almoço, jantar, sono, movimento e menos ultraprocessados.",
        },
        questions: [
          {
            id: "fase-9-q1",
            difficulty: "facil",
            question: "Qual opção é um lanche simples e nutritivo?",
            options: ["Fruta com água", "Refrigerante com bala", "Salgadinho com energético", "Biscoito recheado com refrigerante"],
            correctAnswer: "Fruta com água",
            explanation:
              "Frutas oferecem vitaminas, minerais, fibras e água. É uma opção simples para a rotina.",
          },
          {
            id: "fase-9-q2",
            difficulty: "facil",
            question: "Um bom lanche pode ajudar a:",
            options: ["Manter energia entre as refeições", "Substituir água para sempre", "Evitar todas as frutas", "Eliminar o almoço"],
            correctAnswer: "Manter energia entre as refeições",
            explanation:
              "Lanches equilibrados ajudam a manter disposição e controlar a fome até a próxima refeição.",
          },
          {
            id: "fase-9-q3",
            difficulty: "facil",
            question: "Qual opção combina proteína e energia?",
            options: ["Pão com ovo", "Refrigerante", "Pirulito", "Algodão-doce"],
            correctAnswer: "Pão com ovo",
            explanation:
              "O pão fornece energia e o ovo fornece proteína.",
          },
          {
            id: "fase-9-q4",
            difficulty: "facil",
            question: "Qual item ajuda na organização da rotina saudável?",
            options: ["Garrafinha de água", "Energético diário", "Refrigerante no lugar da água", "Pular todas as refeições"],
            correctAnswer: "Garrafinha de água",
            explanation:
              "Levar uma garrafinha facilita beber água ao longo do dia.",
          },
          {
            id: "fase-9-q5",
            difficulty: "medio",
            question: "Qual lanche escolar é mais equilibrado?",
            options: [
              "Sanduíche simples, fruta e água",
              "Refrigerante, bala e salgadinho",
              "Somente chiclete",
              "Energético e biscoito recheado",
            ],
            correctAnswer: "Sanduíche simples, fruta e água",
            explanation:
              "Essa opção traz energia, nutrientes e hidratação com menos ultraprocessados.",
          },
          {
            id: "fase-9-q6",
            difficulty: "medio",
            question: "Por que planejamento ajuda na alimentação?",
            options: [
              "Porque facilita levar ou escolher opções melhores",
              "Porque impede a pessoa de beber água",
              "Porque obriga todo mundo a comer igual",
              "Porque elimina a fome para sempre",
            ],
            correctAnswer: "Porque facilita levar ou escolher opções melhores",
            explanation:
              "Planejar ajuda a evitar escolhas por impulso e torna opções saudáveis mais acessíveis.",
          },
          {
            id: "fase-9-q7",
            difficulty: "medio",
            question: "Qual opção de lanche tem mais chance de dar saciedade?",
            options: [
              "Iogurte natural com fruta",
              "Refrigerante",
              "Bala",
              "Refresco em pó",
            ],
            correctAnswer: "Iogurte natural com fruta",
            explanation:
              "Essa combinação pode oferecer proteína, vitaminas, minerais e fibras.",
          },
          {
            id: "fase-9-q8",
            difficulty: "medio",
            question: "Qual frase é verdadeira sobre lanches saudáveis?",
            options: [
              "Podem ser simples e feitos com alimentos comuns",
              "Precisam ser sempre caros",
              "Só existem em lojas especiais",
              "Nunca podem ser gostosos",
            ],
            correctAnswer: "Podem ser simples e feitos com alimentos comuns",
            explanation:
              "Fruta, pão com ovo, milho, tapioca e água são exemplos simples e possíveis.",
          },
          {
            id: "fase-9-q9",
            difficulty: "dificil",
            question:
              "Por que chegar com muita fome na próxima refeição pode atrapalhar escolhas equilibradas?",
            options: [
              "Porque a pessoa pode escolher rápido demais e exagerar sem perceber",
              "Porque fome sempre melhora as escolhas",
              "Porque água deixa a pessoa com mais fome obrigatoriamente",
              "Porque frutas causam pressa",
            ],
            correctAnswer:
              "Porque a pessoa pode escolher rápido demais e exagerar sem perceber",
            explanation:
              "Um lanche equilibrado pode ajudar a controlar a fome e favorecer decisões melhores.",
          },
          {
            id: "fase-9-q10",
            difficulty: "dificil",
            question:
              "Qual alternativa mostra uma rotina mais saudável de forma realista?",
            options: [
              "Fazer refeições principais, beber água, dormir bem, se movimentar e reduzir ultraprocessados",
              "Comer só doces e dormir pouco",
              "Pular almoço e tomar energético",
              "Beber refrigerante no lugar de água todos os dias",
            ],
            correctAnswer:
              "Fazer refeições principais, beber água, dormir bem, se movimentar e reduzir ultraprocessados",
            explanation:
              "Saúde envolve o conjunto dos hábitos. Alimentação, água, sono e movimento se complementam.",
          },
        ],
      },
    ],
  },
];

export const allPhases = learningSections.flatMap((section) => section.phases);

export function getPhaseById(phaseId) {
  return allPhases.find((phase) => phase.id === phaseId);
}

export function getNextPhase(currentPhaseId) {
  const currentIndex = allPhases.findIndex((phase) => phase.id === currentPhaseId);

  if (currentIndex === -1) {
    return null;
  }

  return allPhases[currentIndex + 1] || null;
}

export function getPreviousPhase(currentPhaseId) {
  const currentIndex = allPhases.findIndex((phase) => phase.id === currentPhaseId);

  if (currentIndex <= 0) {
    return null;
  }

  return allPhases[currentIndex - 1] || null;
}

function buildLevelFromPhase(phase, section) {
  return {
    ...phase,
    number: phase.order,
    section: section.title,
    description: phase.shortDescription,
    content: phase.summary.quick
  };
}

export const levels = learningSections
  .flatMap((section) => section.phases.map((phase) => buildLevelFromPhase(phase, section)))
  .sort((a, b) => a.order - b.order);

export const sections = learningSections.map((section) => ({
  title: section.title,
  description: section.description,
  levels: section.phases.map((phase) => buildLevelFromPhase(phase, section))
}));

export function findLevelById(id) {
  return levels.find((level) => level.id === id);
}

export function getNextLevel(currentId) {
  const nextPhase = getNextPhase(currentId);
  return nextPhase ? findLevelById(nextPhase.id) : null;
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
