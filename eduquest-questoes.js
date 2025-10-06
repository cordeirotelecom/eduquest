// 📚 BANCO DE QUESTÕES - GRADE CURRICULAR ENSINO FUNDAMENTAL

const questoesEducacionais = {
    // ✏️ PORTUGUÊS - 50 questões
    portugues: [
        // Gramática - Substantivos
        {
            nivel: 1,
            tema: "Substantivos",
            pergunta: "Qual palavra é um SUBSTANTIVO PRÓPRIO?",
            alternativas: ["caderno", "Brasil", "feliz", "correr"],
            correta: 1,
            explicacao: "Brasil é um substantivo próprio pois nomeia um lugar específico e deve ser escrito com letra maiúscula.",
            curiosidade: "Os substantivos próprios sempre são escritos com letra maiúscula!"
        },
        {
            nivel: 1,
            tema: "Substantivos",
            pergunta: "Complete: 'O ___ do gato é macio.' Que tipo de substantivo falta?",
            alternativas: ["pelo", "andar", "bonito", "rapidamente"],
            correta: 0,
            explicacao: "'Pelo' é um substantivo comum que nomeia a pelagem do gato.",
            curiosidade: "Substantivos comuns nomeiam seres, objetos e sensações de forma geral."
        },
        // Verbos
        {
            nivel: 1,
            tema: "Verbos",
            pergunta: "Em 'Maria CANTOU uma música', o verbo está em que tempo?",
            alternativas: ["Presente", "Passado", "Futuro", "Não há verbo"],
            correta: 1,
            explicacao: "CANTOU está no pretérito perfeito (passado), indicando uma ação já concluída.",
            curiosidade: "O sufixo -OU geralmente indica passado nos verbos!"
        },
        {
            nivel: 2,
            tema: "Verbos",
            pergunta: "Qual é o infinitivo do verbo 'farei'?",
            alternativas: ["fazer", "fiz", "faço", "fazendo"],
            correta: 0,
            explicacao: "O infinitivo é a forma não conjugada do verbo, terminada em -ar, -er ou -ir.",
            curiosidade: "Farei → fazer / Comerei → comer / Partirei → partir"
        },
        // Adjetivos
        {
            nivel: 1,
            tema: "Adjetivos",
            pergunta: "Na frase 'O dia está ENSOLARADO', qual é o adjetivo?",
            alternativas: ["dia", "está", "ensolarado", "o"],
            correta: 2,
            explicacao: "ENSOLARADO é um adjetivo que qualifica como está o dia.",
            curiosidade: "Adjetivos dão características aos substantivos!"
        },
        {
            nivel: 2,
            tema: "Adjetivos",
            pergunta: "Qual é o grau superlativo de 'BOM'?",
            alternativas: ["melhor", "muito bom", "ótimo", "boníssimo"],
            correta: 2,
            explicacao: "Ótimo é o superlativo absoluto sintético de bom.",
            curiosidade: "Bom → Ótimo / Mau → Péssimo / Grande → Máximo"
        },
        // Ortografia
        {
            nivel: 1,
            tema: "Ortografia",
            pergunta: "Qual palavra está escrita CORRETAMENTE?",
            alternativas: ["excessão", "exceção", "esceção", "exceçao"],
            correta: 1,
            explicacao: "A forma correta é EXCEÇÃO, com Ç.",
            curiosidade: "Cuidado com o Ç e SS! Exceção, excesso, acessório..."
        },
        {
            nivel: 2,
            tema: "Ortografia",
            pergunta: "Complete: 'Ele ___ cansado ontem.'",
            alternativas: ["estava", "estáva", "istava", "estavá"],
            correta: 0,
            explicacao: "ESTAVA é a forma correta do verbo estar no pretérito imperfeito.",
            curiosidade: "Verbos terminados em -ava indicam ação contínua no passado!"
        },
        // Acentuação
        {
            nivel: 2,
            tema: "Acentuação",
            pergunta: "Por que ÁRVORE é acentuada?",
            alternativas: ["É oxítona", "É paroxítona", "É proparoxítona", "Não deveria ser acentuada"],
            correta: 2,
            explicacao: "ÁRVORE é proparoxítona (ÁR-vo-re) e todas as proparoxítonas são acentuadas!",
            curiosidade: "PRO-PA-RO-XÍ-TO-NA também é proparoxítona!"
        },
        {
            nivel: 2,
            tema: "Acentuação",
            pergunta: "Qual palavra deve ter acento?",
            alternativas: ["cafe", "rapido", "papel", "amor"],
            correta: 1,
            explicacao: "RÁPIDO é paroxítona terminada em O e deve ser acentuada.",
            curiosidade: "Paroxítonas terminadas em L, R, X, N, Ã(S), ÃO(S), I(S), U(S), PS não são acentuadas."
        },
        // Interpretação
        {
            nivel: 1,
            tema: "Interpretação",
            pergunta: "'Pedro comprou 3 livros e Maria 2 revistas.' Quantos itens foram comprados?",
            alternativas: ["2", "3", "5", "6"],
            correta: 2,
            explicacao: "3 livros + 2 revistas = 5 itens no total.",
            curiosidade: "Sempre leia com atenção para interpretar corretamente!"
        },
        // Literatura
        {
            nivel: 2,
            tema: "Literatura",
            pergunta: "Monteiro Lobato criou qual personagem famosa?",
            alternativas: ["Dona Benta", "Cinderela", "Branca de Neve", "Chapeuzinho"],
            correta: 0,
            explicacao: "Monteiro Lobato criou o Sítio do Picapau Amarelo com Dona Benta, Narizinho, Pedrinho e outros.",
            curiosidade: "O Sítio do Picapau Amarelo é uma das obras mais importantes da literatura infantil brasileira!"
        },
        // Pontuação
        {
            nivel: 1,
            tema: "Pontuação",
            pergunta: "Qual pontuação indica uma pergunta?",
            alternativas: [".", "!", "?", ","],
            correta: 2,
            explicacao: "O ponto de interrogação (?) é usado em frases interrogativas (perguntas).",
            curiosidade: "! = admiração / . = finaliza frase / , = pausa breve"
        },
        {
            nivel: 2,
            tema: "Pontuação",
            pergunta: "Na frase 'Maria, venha aqui!', a vírgula indica:",
            alternativas: ["Pausa", "Vocativo", "Enumeração", "Erro"],
            correta: 1,
            explicacao: "A vírgula isola o vocativo (chamamento) Maria.",
            curiosidade: "Vocativo é quando chamamos alguém: 'João, olhe aqui!'"
        },
        // Pronomes
        {
            nivel: 2,
            tema: "Pronomes",
            pergunta: "Em 'ELE correu muito', ELE é um pronome:",
            alternativas: ["Possessivo", "Demonstrativo", "Pessoal", "Indefinido"],
            correta: 2,
            explicacao: "ELE é um pronome pessoal do caso reto (sujeito da frase).",
            curiosidade: "Pronomes pessoais: eu, tu, ele, nós, vós, eles"
        },
        {
            nivel: 2,
            tema: "Pronomes",
            pergunta: "Qual pronome completa: '___ caderno é seu?'",
            alternativas: ["Este", "Estes", "Esta", "Estas"],
            correta: 0,
            explicacao: "ESTE concorda com caderno (masculino singular).",
            curiosidade: "Este/esta = perto / Esse/essa = médio / Aquele/aquela = longe"
        },
        // Concordância
        {
            nivel: 2,
            tema: "Concordância",
            pergunta: "Complete corretamente: 'As meninas ___ cansadas.'",
            alternativas: ["está", "estão", "estar", "estamos"],
            correta: 1,
            explicacao: "ESTÃO concorda com 'as meninas' (plural).",
            curiosidade: "O verbo deve concordar com o sujeito em número e pessoa!"
        },
        // Sinônimos e Antônimos
        {
            nivel: 1,
            tema: "Sinônimos",
            pergunta: "Qual é um SINÔNIMO de 'alegre'?",
            alternativas: ["triste", "feliz", "bravo", "cansado"],
            correta: 1,
            explicacao: "Feliz e alegre têm significados parecidos (sinônimos).",
            curiosidade: "Sinônimos = palavras parecidas / Antônimos = opostas"
        },
        {
            nivel: 1,
            tema: "Antônimos",
            pergunta: "Qual é o ANTÔNIMO de 'quente'?",
            alternativas: ["morno", "gelado", "frio", "legal"],
            correta: 2,
            explicacao: "Frio é o oposto de quente.",
            curiosidade: "Alto ↔ Baixo / Rápido ↔ Lento / Claro ↔ Escuro"
        },
        // Sílabas
        {
            nivel: 1,
            tema: "Divisão Silábica",
            pergunta: "Quantas sílabas tem a palavra CHOCOLATE?",
            alternativas: ["2", "3", "4", "5"],
            correta: 2,
            explicacao: "CHO-CO-LA-TE tem 4 sílabas.",
            curiosidade: "Conte batendo palmas: CHO-CO-LA-TE!"
        },
        // Figuras de Linguagem
        {
            nivel: 3,
            tema: "Metáfora",
            pergunta: "Em 'Meu coração é um oceano de emoções', há uma:",
            alternativas: ["Comparação", "Metáfora", "Ironia", "Hipérbole"],
            correta: 1,
            explicacao: "Metáfora compara o coração a um oceano sem usar 'como'.",
            curiosidade: "Metáfora = comparação implícita / 'Você é meu sol'"
        },
        {
            nivel: 1,
            tema: "Classes Gramaticais",
            pergunta: "Qual classe é a palavra 'rapidamente'?",
            alternativas: ["Adjetivo", "Verbo", "Advérbio", "Substantivo"],
            correta: 2,
            explicacao: "Advérbios de modo terminam em -MENTE e modificam verbos.",
            curiosidade: "Rápido (adjetivo) → rapidamente (advérbio)"
        },
        // PORTUGUÊS EXPANDIDO - Mais 30 questões
        {
            nivel: 2,
            tema: "Preposições",
            pergunta: "Em 'Vou À escola', qual preposição está sendo usada?",
            alternativas: ["A", "À (com crase)", "Há", "Ah"],
            correta: 1,
            explicacao: "À (com crase) é a junção da preposição A + artigo A.",
            curiosidade: "Crase = fusão de duas letras 'a' em uma só!"
        },
        {
            nivel: 2,
            tema: "Conjunções",
            pergunta: "Em 'Estudei MAS não passei', MAS é uma conjunção:",
            alternativas: ["Aditiva", "Adversativa", "Conclusiva", "Explicativa"],
            correta: 1,
            explicacao: "MAS indica oposição/contraste, sendo uma conjunção adversativa.",
            curiosidade: "Outras adversativas: porém, contudo, todavia, entretanto"
        },
        {
            nivel: 3,
            tema: "Regência Verbal",
            pergunta: "Complete: 'Assisti ___ filme ontem.'",
            alternativas: ["o", "ao", "no", "um"],
            correta: 1,
            explicacao: "O verbo ASSISTIR (ver) exige preposição A: assisti AO filme.",
            curiosidade: "Assistir = ajudar (não usa prep.) / Assistir = ver (usa A)"
        },
        {
            nivel: 3,
            tema: "Concordância",
            pergunta: "Qual frase está CORRETA?",
            alternativas: ["Fazem dois anos", "Faz dois anos", "Fazem dois ano", "Faz dois ano"],
            correta: 1,
            explicacao: "O verbo FAZER indicando tempo é impessoal (não flexiona): FAZ dois anos.",
            curiosidade: "Verbos impessoais: haver, fazer (tempo), chover, nevar"
        },
        {
            nivel: 2,
            tema: "Crase",
            pergunta: "Onde há ERRO de crase?",
            alternativas: ["Vou à praia", "Cheguei à casa", "Fui à pé", "Vim à toa"],
            correta: 2,
            explicacao: "A pé NÃO tem crase! É locução adverbial masculina.",
            curiosidade: "Não há crase antes de palavras masculinas!"
        },
        {
            nivel: 1,
            tema: "Plural",
            pergunta: "Qual é o plural de PAPEL?",
            alternativas: ["Papeis", "Papéis", "Papeles", "Papéles"],
            correta: 1,
            explicacao: "PAPEL → PAPÉIS. Palavras terminadas em -EL fazem plural em -ÉIS.",
            curiosidade: "Anel → Anéis / Funil → Funis / Barril → Barris"
        },
        {
            nivel: 2,
            tema: "Termos da Oração",
            pergunta: "Em 'João comprou flores', o sujeito é:",
            alternativas: ["Comprou", "Flores", "João", "Não há sujeito"],
            correta: 2,
            explicacao: "JOÃO é o sujeito (quem pratica a ação de comprar).",
            curiosidade: "Sujeito = quem? / Predicado = o que faz?"
        },
        {
            nivel: 2,
            tema: "Vozes Verbais",
            pergunta: "A casa FOI CONSTRUÍDA por Pedro. Que voz verbal?",
            alternativas: ["Ativa", "Passiva", "Reflexiva", "Recíproca"],
            correta: 1,
            explicacao: "Voz passiva: o sujeito sofre a ação (casa foi construída).",
            curiosidade: "Ativa: Pedro construiu a casa / Passiva: A casa foi construída"
        },
        {
            nivel: 3,
            tema: "Análise Sintática",
            pergunta: "Em 'Dei flores A Maria', 'A Maria' é:",
            alternativas: ["Objeto direto", "Objeto indireto", "Adjunto adverbial", "Predicativo"],
            correta: 1,
            explicacao: "A MARIA é objeto indireto (preposição A + complemento verbal).",
            curiosidade: "OD = sem preposição / OI = com preposição"
        },
        {
            nivel: 2,
            tema: "Tempos Verbais",
            pergunta: "Qual frase está no FUTURO DO PRETÉRITO?",
            alternativas: ["Eu faria", "Eu farei", "Eu fiz", "Eu faço"],
            correta: 0,
            explicacao: "FARIA é futuro do pretérito (indica condição ou incerteza).",
            curiosidade: "Indica algo que aconteceria sob determinada condição!"
        },
        {
            nivel: 1,
            tema: "Interjeições",
            pergunta: "Qual é uma INTERJEIÇÃO de dor?",
            alternativas: ["Olá!", "Ai!", "Oba!", "Psiu!"],
            correta: 1,
            explicacao: "AI! expressa dor ou sofrimento.",
            curiosidade: "Outras: Ah! (alívio), Oba! (alegria), Psiu! (silêncio)"
        },
        {
            nivel: 3,
            tema: "Colocação Pronominal",
            pergunta: "Qual está CORRETA?",
            alternativas: ["Me falaram", "Falaram-me", "Ambas", "Nenhuma"],
            correta: 2,
            explicacao: "Ambas estão corretas! Me falaram (próclise) e Falaram-me (ênclise).",
            curiosidade: "Mesóclise: Falar-me-ão (raro no dia a dia)"
        },
        {
            nivel: 2,
            tema: "Linguagem Figurada",
            pergunta: "'Aquele aluno é uma FERA em matemática' é:",
            alternativas: ["Sentido literal", "Metáfora", "Pleonasmo", "Eufemismo"],
            correta: 1,
            explicacao: "É metáfora: comparação implícita (aluno = fera = muito bom).",
            curiosidade: "Metáforas deixam textos mais expressivos e criativos!"
        },
        {
            nivel: 2,
            tema: "Ditados Populares",
            pergunta: "Complete: 'Quem não tem cão, ___'",
            alternativas: ["compra um", "fica sem", "caça com gato", "adota um"],
            correta: 2,
            explicacao: "'Quem não tem cão, caça com gato' = use o que tem disponível!",
            curiosidade: "Ditados populares transmitem sabedoria cultural!"
        },
        {
            nivel: 1,
            tema: "Aumentativo e Diminutivo",
            pergunta: "Qual é o DIMINUTIVO de CASA?",
            alternativas: ["Casão", "Casinha", "Casona", "Casarão"],
            correta: 1,
            explicacao: "CASINHA é o diminutivo. Terminações: -inho, -zinho, -ito.",
            curiosidade: "Aumentativo: -ão, -ona, -aço / Diminutivo: -inho, -ito"
        },
        {
            nivel: 3,
            tema: "Tipos de Predicado",
            pergunta: "Em 'Maria está FELIZ', o predicado é:",
            alternativas: ["Verbal", "Nominal", "Verbo-nominal", "Não há predicado"],
            correta: 1,
            explicacao: "Predicado NOMINAL: verbo de ligação (está) + predicativo (feliz).",
            curiosidade: "Verbos de ligação: ser, estar, ficar, parecer, permanecer"
        },
        {
            nivel: 2,
            tema: "Formação de Palavras",
            pergunta: "INFELIZ é formada por:",
            alternativas: ["Composição", "Derivação prefixal", "Derivação sufixal", "Hibridismo"],
            correta: 1,
            explicacao: "IN (prefixo) + FELIZ = derivação prefixal (acréscimo de prefixo).",
            curiosidade: "Prefixos comuns: in-, des-, re-, anti-, super-"
        },
        {
            nivel: 3,
            tema: "Orações Subordinadas",
            pergunta: "'Espero QUE você estude' - QUE inicia oração:",
            alternativas: ["Coordenada", "Subordinada substantiva", "Subordinada adjetiva", "Principal"],
            correta: 1,
            explicacao: "Oração subordinada substantiva objetiva direta (complementa o verbo esperar).",
            curiosidade: "Subordinadas funcionam como termos da oração principal!"
        },
        {
            nivel: 2,
            tema: "Linguagem Coloquial",
            pergunta: "Qual é a forma CULTA de 'Ele não sabe de nada'?",
            alternativas: ["Ele não sabe nada", "Ele sabe nada", "Ele nada sabe", "Todas corretas"],
            correta: 0,
            explicacao: "'DE nada' é redundante. Forma culta: Ele não sabe nada.",
            curiosidade: "Evite dupla negação na língua culta!"
        },
        {
            nivel: 1,
            tema: "Gênero de Substantivos",
            pergunta: "Qual palavra muda de sentido com o gênero?",
            alternativas: ["Mesa", "Cadeira", "Capital", "Livro"],
            correta: 2,
            explicacao: "O capital (dinheiro) / A capital (cidade sede). Muda o sentido!",
            curiosidade: "O/A cabeça, o/a grama, o/a língua também mudam!"
        },
        {
            nivel: 3,
            tema: "Funções da Linguagem",
            pergunta: "'A água FERVE a 100°C' - Função da linguagem:",
            alternativas: ["Emotiva", "Conativa", "Referencial", "Fática"],
            correta: 2,
            explicacao: "Função REFERENCIAL: foco na informação objetiva/científica.",
            curiosidade: "6 funções: emotiva, conativa, referencial, fática, metalinguística, poética"
        },
        {
            nivel: 2,
            tema: "Homônimos",
            pergunta: "CONCERTAR e CONSERTAR são:",
            alternativas: ["Sinônimos", "Antônimos", "Parônimos", "Homônimos"],
            correta: 2,
            explicacao: "PARÔNIMOS: palavras parecidas mas com sentidos diferentes.",
            curiosidade: "Concertar = harmonizar / Consertar = reparar"
        },
        {
            nivel: 3,
            tema: "Período Composto",
            pergunta: "Quantas orações há em: 'Vim, vi e venci'?",
            alternativas: ["1", "2", "3", "4"],
            correta: 2,
            explicacao: "3 orações coordenadas: 1) Vim, 2) vi, 3) venci.",
            curiosidade: "Frase famosa de Júlio César!"
        },
        {
            nivel: 2,
            tema: "Modos Verbais",
            pergunta: "'ESTUDE mais!' - Modo verbal:",
            alternativas: ["Indicativo", "Subjuntivo", "Imperativo", "Infinitivo"],
            correta: 2,
            explicacao: "Modo IMPERATIVO expressa ordem, pedido ou conselho.",
            curiosidade: "Indicativo = certeza / Subjuntivo = dúvida / Imperativo = ordem"
        },
        {
            nivel: 1,
            tema: "Encontros Vocálicos",
            pergunta: "Em SAUDADE, há um:",
            alternativas: ["Ditongo", "Tritongo", "Hiato", "Dígrafo"],
            correta: 0,
            explicacao: "SAU-DA-DE: AU é um ditongo (duas vogais na mesma sílaba).",
            curiosidade: "Ditongo: 2 vogais juntas / Hiato: 2 vogais separadas"
        },
        {
            nivel: 3,
            tema: "Figuras de Sintaxe",
            pergunta: "'Subir para cima' é exemplo de:",
            alternativas: ["Metáfora", "Pleonasmo", "Eufemismo", "Hipérbole"],
            correta: 1,
            explicacao: "PLEONASMO: redundância (subir já indica 'para cima').",
            curiosidade: "Às vezes usado para ênfase: 'Vi com meus próprios olhos!'"
        },
        {
            nivel: 2,
            tema: "Estrangeirismo",
            pergunta: "Qual palavra NÃO é um estrangeirismo?",
            alternativas: ["Shopping", "Download", "Futebol", "Abacaxi"],
            correta: 3,
            explicacao: "ABACAXI vem do tupi-guarani, não é estrangeirismo!",
            curiosidade: "Muitas palavras do português vêm do tupi: pipoca, mandioca, caju"
        },
        {
            nivel: 3,
            tema: "Versificação",
            pergunta: "Versos com 10 sílabas poéticas são:",
            alternativas: ["Redondilha menor", "Redondilha maior", "Decassílabos", "Alexandrinos"],
            correta: 2,
            explicacao: "DECASSÍLABOS têm 10 sílabas poéticas.",
            curiosidade: "Camões usava muito os decassílabos em Os Lusíadas!"
        },
        {
            nivel: 2,
            tema: "Neologismo",
            pergunta: "INTERNETAR é um exemplo de:",
            alternativas: ["Arcaísmo", "Neologismo", "Estrangeirismo", "Regionalismo"],
            correta: 1,
            explicacao: "NEOLOGISMO: palavra recém-criada (internet + sufixo -ar).",
            curiosidade: "Novas palavras surgem com tecnologia e cultura!"
        },
        {
            nivel: 3,
            tema: "Semântica",
            pergunta: "'Pé da mesa' usa a palavra pé em sentido:",
            alternativas: ["Próprio", "Figurado", "Arcaico", "Regional"],
            correta: 1,
            explicacao: "Sentido FIGURADO: pé da mesa não é literalmente um pé humano.",
            curiosidade: "Polissemia: uma palavra com vários significados!"
        }
    ],

    // 🔢 MATEMÁTICA - 50 questões
    matematica: [
        // Operações Básicas
        {
            nivel: 1,
            tema: "Adição",
            pergunta: "Quanto é 47 + 35?",
            alternativas: ["72", "82", "92", "81"],
            correta: 1,
            explicacao: "47 + 35 = 82. Somamos 7+5=12 (vai 1) e 4+3+1=8.",
            curiosidade: "A ordem dos números não altera a soma: 47+35 = 35+47"
        },
        {
            nivel: 1,
            tema: "Subtração",
            pergunta: "Quanto é 100 - 67?",
            alternativas: ["33", "43", "37", "23"],
            correta: 0,
            explicacao: "100 - 67 = 33. Você pode contar de 67 até 100.",
            curiosidade: "Subtrair é o mesmo que tirar ou encontrar a diferença!"
        },
        {
            nivel: 1,
            tema: "Multiplicação",
            pergunta: "7 × 8 = ?",
            alternativas: ["54", "56", "48", "64"],
            correta: 1,
            explicacao: "7 × 8 = 56. É o mesmo que somar 7 oito vezes!",
            curiosidade: "7×8 é uma das mais difíceis da tabuada!"
        },
        {
            nivel: 1,
            tema: "Divisão",
            pergunta: "48 ÷ 6 = ?",
            alternativas: ["6", "7", "8", "9"],
            correta: 2,
            explicacao: "48 ÷ 6 = 8. Quantos grupos de 6 cabem em 48? 8 grupos!",
            curiosidade: "Divisão é distribuir igualmente!"
        },
        // Frações
        {
            nivel: 2,
            tema: "Frações",
            pergunta: "Quanto é 1/2 de 20?",
            alternativas: ["5", "10", "15", "20"],
            correta: 1,
            explicacao: "1/2 de 20 = 20÷2 = 10. Metade de 20 é 10.",
            curiosidade: "1/2 = metade = 50%"
        },
        {
            nivel: 2,
            tema: "Frações",
            pergunta: "Qual fração é maior: 1/2 ou 1/4?",
            alternativas: ["1/2", "1/4", "São iguais", "Não dá pra comparar"],
            correta: 0,
            explicacao: "1/2 = 0,5 é maior que 1/4 = 0,25. Meio é maior que um quarto!",
            curiosidade: "Quanto MAIOR o denominador, MENOR a fração!"
        },
        // Geometria
        {
            nivel: 1,
            tema: "Geometria",
            pergunta: "Quantos lados tem um TRIÂNGULO?",
            alternativas: ["2", "3", "4", "5"],
            correta: 1,
            explicacao: "TRI-ângulo = 3 ângulos e 3 lados.",
            curiosidade: "Tri = 3 / Quadri = 4 / Penta = 5 / Hexa = 6"
        },
        {
            nivel: 2,
            tema: "Área",
            pergunta: "A área de um retângulo 5×3 é:",
            alternativas: ["8", "15", "16", "25"],
            correta: 1,
            explicacao: "Área = base × altura = 5 × 3 = 15.",
            curiosidade: "Área é sempre em unidades quadradas (m², cm², km²)"
        },
        {
            nivel: 2,
            tema: "Perímetro",
            pergunta: "O perímetro de um quadrado de lado 4 é:",
            alternativas: ["8", "12", "16", "20"],
            correta: 2,
            explicacao: "Perímetro = soma dos lados = 4+4+4+4 = 16.",
            curiosidade: "Perímetro é o contorno da figura!"
        },
        // Números Decimais
        {
            nivel: 2,
            tema: "Decimais",
            pergunta: "0,5 é igual a qual fração?",
            alternativas: ["1/5", "1/2", "1/4", "1/3"],
            correta: 1,
            explicacao: "0,5 = 5/10 = 1/2 (simplificando).",
            curiosidade: "0,5 = 1/2 = 50% são formas diferentes do mesmo número!"
        },
        {
            nivel: 2,
            tema: "Decimais",
            pergunta: "Quanto é 2,5 + 3,7?",
            alternativas: ["5,2", "6,2", "5,12", "6,12"],
            correta: 1,
            explicacao: "2,5 + 3,7 = 6,2. Alinhe as vírgulas e some!",
            curiosidade: "Sempre alinhe as vírgulas ao somar decimais!"
        },
        // Porcentagem
        {
            nivel: 2,
            tema: "Porcentagem",
            pergunta: "10% de 50 é:",
            alternativas: ["5", "10", "15", "50"],
            correta: 0,
            explicacao: "10% = 10/100 = 0,1. Então 0,1 × 50 = 5.",
            curiosidade: "10% é o mesmo que dividir por 10!"
        },
        {
            nivel: 3,
            tema: "Porcentagem",
            pergunta: "Se algo custa R$100 e tem 25% de desconto, o novo preço é:",
            alternativas: ["R$25", "R$50", "R$75", "R$125"],
            correta: 2,
            explicacao: "25% de 100 = 25. Então 100 - 25 = 75.",
            curiosidade: "Desconto de 25% = pagar 75% do valor original!"
        },
        // Problemas Lógicos
        {
            nivel: 2,
            tema: "Problemas",
            pergunta: "Ana tem 15 figurinhas, deu 5 para João. Quantas ela tem agora?",
            alternativas: ["5", "10", "15", "20"],
            correta: 1,
            explicacao: "15 - 5 = 10 figurinhas restantes.",
            curiosidade: "Identificar a operação correta é essencial!"
        },
        {
            nivel: 2,
            tema: "Problemas",
            pergunta: "Um pacote tem 24 balas. Dividindo igualmente entre 6 crianças, cada uma recebe:",
            alternativas: ["4", "6", "8", "12"],
            correta: 0,
            explicacao: "24 ÷ 6 = 4 balas por criança.",
            curiosidade: "Dividir = distribuir igualmente!"
        },
        // Expressões Numéricas
        {
            nivel: 3,
            tema: "Expressões",
            pergunta: "Quanto é 5 + 3 × 2?",
            alternativas: ["16", "13", "11", "10"],
            correta: 2,
            explicacao: "Primeiro multiplicação: 3×2=6. Depois soma: 5+6=11.",
            curiosidade: "Ordem: 1º parênteses, 2º potências, 3º ×÷, 4º +−"
        },
        {
            nivel: 3,
            tema: "Expressões",
            pergunta: "(8 + 2) × 3 = ?",
            alternativas: ["13", "24", "30", "18"],
            correta: 2,
            explicacao: "Primeiro parênteses: 8+2=10. Depois: 10×3=30.",
            curiosidade: "Parênteses sempre vem primeiro!"
        },
        // Números Primos
        {
            nivel: 3,
            tema: "Números Primos",
            pergunta: "Qual NÃO é número primo?",
            alternativas: ["2", "3", "9", "7"],
            correta: 2,
            explicacao: "9 é divisível por 1, 3 e 9. Primos só têm 2 divisores!",
            curiosidade: "Números primos: 2, 3, 5, 7, 11, 13, 17, 19, 23..."
        },
        // MMC e MDC
        {
            nivel: 3,
            tema: "MMC",
            pergunta: "O MMC de 4 e 6 é:",
            alternativas: ["4", "6", "12", "24"],
            correta: 2,
            explicacao: "Múltiplos de 4: 4, 8, 12... / Múltiplos de 6: 6, 12... / Menor comum: 12",
            curiosidade: "MMC = Mínimo Múltiplo Comum"
        },
        // Equações Simples
        {
            nivel: 3,
            tema: "Equações",
            pergunta: "Se x + 5 = 12, então x é:",
            alternativas: ["5", "7", "12", "17"],
            correta: 1,
            explicacao: "x = 12 - 5 = 7. Isolamos o x passando o 5 subtraindo.",
            curiosidade: "O que está somando passa subtraindo e vice-versa!"
        },
        // Mais questões de Matemática...
        {
            nivel: 1,
            tema: "Sistema Monetário",
            pergunta: "R$1,00 tem quantos centavos?",
            alternativas: ["10", "50", "100", "1000"],
            correta: 2,
            explicacao: "1 real = 100 centavos.",
            curiosidade: "Centavo vem de 'cento' (100 partes)!"
        },
        // MATEMÁTICA EXPANDIDA - Mais 30 questões
        {
            nivel: 2,
            tema: "Razão e Proporção",
            pergunta: "Se 3 canetas custam R$9, quanto custam 5 canetas?",
            alternativas: ["R$12", "R$15", "R$18", "R$20"],
            correta: 1,
            explicacao: "3 canetas = R$9, então 1 = R$3. Logo, 5 canetas = 5×3 = R$15.",
            curiosidade: "Regra de três simples é muito útil no dia a dia!"
        },
        {
            nivel: 3,
            tema: "Potenciação",
            pergunta: "Quanto é 2⁵ (2 elevado a 5)?",
            alternativas: ["10", "25", "32", "64"],
            correta: 2,
            explicacao: "2⁵ = 2×2×2×2×2 = 32.",
            curiosidade: "Potências de 2: 2¹=2, 2²=4, 2³=8, 2⁴=16, 2⁵=32, 2⁶=64"
        },
        {
            nivel: 3,
            tema: "Raiz Quadrada",
            pergunta: "Qual é a raiz quadrada de 144?",
            alternativas: ["11", "12", "13", "14"],
            correta: 1,
            explicacao: "√144 = 12, pois 12×12 = 144.",
            curiosidade: "Raiz quadrada é a operação inversa da potenciação!"
        },
        {
            nivel: 2,
            tema: "Unidades de Medida",
            pergunta: "1 metro tem quantos centímetros?",
            alternativas: ["10", "100", "1000", "10000"],
            correta: 1,
            explicacao: "1 metro = 100 centímetros.",
            curiosidade: "Centi = 100 (centésima parte) / Mili = 1000"
        },
        {
            nivel: 2,
            tema: "Média Aritmética",
            pergunta: "A média de 5, 7 e 9 é:",
            alternativas: ["6", "7", "8", "9"],
            correta: 1,
            explicacao: "Média = (5+7+9)÷3 = 21÷3 = 7.",
            curiosidade: "Média aritmética = soma dos valores ÷ quantidade"
        },
        {
            nivel: 3,
            tema: "Ângulos",
            pergunta: "Ângulo de 90° é chamado de:",
            alternativas: ["Agudo", "Reto", "Obtuso", "Raso"],
            correta: 1,
            explicacao: "Ângulo RETO = exatamente 90°.",
            curiosidade: "Agudo < 90° / Reto = 90° / Obtuso > 90° / Raso = 180°"
        },
        {
            nivel: 2,
            tema: "Volume",
            pergunta: "Volume de um cubo de lado 3 é:",
            alternativas: ["9", "27", "6", "12"],
            correta: 1,
            explicacao: "Volume = lado³ = 3×3×3 = 27.",
            curiosidade: "Volume é sempre em unidades cúbicas (m³, cm³, L)"
        },
        {
            nivel: 3,
            tema: "Probabilidade",
            pergunta: "Ao jogar um dado, qual a chance de sair 6?",
            alternativas: ["1/2", "1/3", "1/6", "1/12"],
            correta: 2,
            explicacao: "1 chance favorável (6) em 6 possibilidades = 1/6.",
            curiosidade: "Probabilidade = casos favoráveis / casos possíveis"
        },
        {
            nivel: 2,
            tema: "Regra de Sinais",
            pergunta: "(-3) × (-4) = ?",
            alternativas: ["-12", "12", "-7", "7"],
            correta: 1,
            explicacao: "Negativo × Negativo = POSITIVO. (-3)×(-4) = +12.",
            curiosidade: "Sinais iguais = + / Sinais diferentes = −"
        },
        {
            nivel: 3,
            tema: "Estatística",
            pergunta: "Em {2,3,3,3,5}, qual é a MODA?",
            alternativas: ["2", "3", "5", "Não há"],
            correta: 1,
            explicacao: "MODA = valor que mais aparece = 3 (aparece 3 vezes).",
            curiosidade: "Moda ≠ média ≠ mediana (três medidas diferentes!)"
        },
        {
            nivel: 2,
            tema: "Juros Simples",
            pergunta: "R$100 com juros de 10% ao mês, após 1 mês fica:",
            alternativas: ["R$100", "R$110", "R$101", "R$120"],
            correta: 1,
            explicacao: "Juros = 100 × 0,10 = R$10. Total = 100 + 10 = R$110.",
            curiosidade: "Juros simples: sempre calcula sobre o valor inicial!"
        },
        {
            nivel: 3,
            tema: "Conjuntos",
            pergunta: "A ∪ B significa:",
            alternativas: ["Interseção", "União", "Diferença", "Complemento"],
            correta: 1,
            explicacao: "∪ é o símbolo de UNIÃO (todos elementos de A e B).",
            curiosidade: "∩ = interseção (elementos comuns) / ∪ = união (todos)"
        },
        {
            nivel: 2,
            tema: "Ordem de Grandeza",
            pergunta: "1 quilômetro tem quantos metros?",
            alternativas: ["10", "100", "1000", "10000"],
            correta: 2,
            explicacao: "Quilo = mil. 1 km = 1000 metros.",
            curiosidade: "Quilo=1000 / Hecto=100 / Deca=10 / Deci=0,1 / Centi=0,01 / Mili=0,001"
        },
        {
            nivel: 3,
            tema: "Números Romanos",
            pergunta: "XXV em números arábicos é:",
            alternativas: ["15", "20", "25", "30"],
            correta: 2,
            explicacao: "X=10, V=5. XX+V = 20+5 = 25.",
            curiosidade: "I=1, V=5, X=10, L=50, C=100, D=500, M=1000"
        },
        {
            nivel: 2,
            tema: "Escalas",
            pergunta: "Em uma escala 1:100, 2cm no mapa representa:",
            alternativas: ["2m", "20m", "200m", "2000m"],
            correta: 0,
            explicacao: "2cm × 100 = 200cm = 2 metros.",
            curiosidade: "Escala 1:100 significa que 1cm no mapa = 100cm na realidade"
        },
        {
            nivel: 3,
            tema: "Progressão Aritmética",
            pergunta: "Próximo número: 2, 5, 8, 11, ___",
            alternativas: ["13", "14", "15", "16"],
            correta: 1,
            explicacao: "PA com razão 3. Próximo: 11+3 = 14.",
            curiosidade: "PA: cada termo = anterior + razão constante"
        },
        {
            nivel: 3,
            tema: "Progressão Geométrica",
            pergunta: "Próximo número: 2, 6, 18, 54, ___",
            alternativas: ["108", "162", "216", "270"],
            correta: 1,
            explicacao: "PG com razão 3. Próximo: 54×3 = 162.",
            curiosidade: "PG: cada termo = anterior × razão constante"
        },
        {
            nivel: 2,
            tema: "Gráficos",
            pergunta: "Gráfico de pizza mostra:",
            alternativas: ["Evolução", "Proporções", "Comparação", "Dispersão"],
            correta: 1,
            explicacao: "Gráfico de pizza (setores) mostra PROPORÇÕES de um todo.",
            curiosidade: "Linha=evolução / Barras=comparação / Pizza=proporção"
        },
        {
            nivel: 3,
            tema: "Teorema de Pitágoras",
            pergunta: "Em um triângulo retângulo: a² + b² = ?",
            alternativas: ["a+b", "c", "c²", "2c"],
            correta: 2,
            explicacao: "Teorema de Pitágoras: a² + b² = c² (hipotenusa ao quadrado).",
            curiosidade: "Um dos teoremas mais famosos da matemática!"
        },
        {
            nivel: 2,
            tema: "Simetria",
            pergunta: "Quantos eixos de simetria tem um quadrado?",
            alternativas: ["0", "2", "4", "8"],
            correta: 2,
            explicacao: "Quadrado tem 4 eixos de simetria (2 diagonais + 2 medianas).",
            curiosidade: "Círculo tem infinitos eixos de simetria!"
        },
        {
            nivel: 3,
            tema: "Combinação",
            pergunta: "De quantas formas posso escolher 2 frutas entre 4?",
            alternativas: ["4", "6", "8", "12"],
            correta: 1,
            explicacao: "C(4,2) = 4!/(2!×2!) = 6 combinações.",
            curiosidade: "Combinação: ordem NÃO importa / Arranjo: ordem importa"
        },
        {
            nivel: 2,
            tema: "Conversão",
            pergunta: "3,5 horas equivalem a quantos minutos?",
            alternativas: ["35", "105", "210", "350"],
            correta: 2,
            explicacao: "3,5h = 3h + 0,5h = 180min + 30min = 210 minutos.",
            curiosidade: "1h = 60min / 0,5h = 30min / 0,25h = 15min"
        },
        {
            nivel: 3,
            tema: "Função",
            pergunta: "Se f(x) = 2x + 1, quanto é f(3)?",
            alternativas: ["5", "6", "7", "8"],
            correta: 2,
            explicacao: "f(3) = 2×3 + 1 = 6 + 1 = 7.",
            curiosidade: "Função é uma relação entre valores de entrada e saída!"
        },
        {
            nivel: 2,
            tema: "Divisibilidade",
            pergunta: "Todo número divisível por 6 é divisível também por:",
            alternativas: ["2 e 3", "Apenas 2", "Apenas 3", "4 e 8"],
            correta: 0,
            explicacao: "6 = 2×3, então todo múltiplo de 6 é múltiplo de 2 E de 3.",
            curiosidade: "Divisibilidade por 6: par E divisível por 3"
        },
        {
            nivel: 3,
            tema: "Notação Científica",
            pergunta: "300.000 em notação científica é:",
            alternativas: ["3×10⁴", "3×10⁵", "3×10⁶", "30×10⁴"],
            correta: 1,
            explicacao: "300.000 = 3×100.000 = 3×10⁵.",
            curiosidade: "Notação científica facilita escrever números muito grandes ou pequenos!"
        },
        {
            nivel: 2,
            tema: "Triângulos",
            pergunta: "Soma dos ângulos internos de um triângulo:",
            alternativas: ["90°", "180°", "270°", "360°"],
            correta: 1,
            explicacao: "SEMPRE 180° em qualquer triângulo!",
            curiosidade: "Quadrilátero = 360° / Pentágono = 540°"
        },
        {
            nivel: 3,
            tema: "Logaritmo",
            pergunta: "log₂ 8 = ?",
            alternativas: ["2", "3", "4", "8"],
            correta: 1,
            explicacao: "log₂ 8 = 3, pois 2³ = 8.",
            curiosidade: "Logaritmo é a operação inversa da potenciação!"
        },
        {
            nivel: 2,
            tema: "Polígonos",
            pergunta: "Polígono de 8 lados é:",
            alternativas: ["Hexágono", "Heptágono", "Octógono", "Eneágono"],
            correta: 2,
            explicacao: "OCTÓGONO tem 8 lados (octo = oito).",
            curiosidade: "Hexa=6 / Hepta=7 / Octo=8 / Enea=9 / Deca=10"
        },
        {
            nivel: 3,
            tema: "Matrizes",
            pergunta: "Matriz 3×2 tem quantos elementos?",
            alternativas: ["3", "5", "6", "9"],
            correta: 2,
            explicacao: "3 linhas × 2 colunas = 6 elementos.",
            curiosidade: "Matrizes são usadas em computação gráfica e jogos!"
        }
    ],

    // 🏛️ HISTÓRIA - 50 questões
    historia: [
        // Brasil Colônia
        {
            nivel: 1,
            tema: "Descobrimento",
            pergunta: "Em que ano Pedro Álvares Cabral chegou ao Brasil?",
            alternativas: ["1400", "1500", "1600", "1700"],
            correta: 1,
            explicacao: "Em 1500, no dia 22 de abril, a frota portuguesa chegou ao Brasil.",
            curiosidade: "Eles pensaram que era uma ilha e chamaram de 'Ilha de Vera Cruz'!"
        },
        {
            nivel: 1,
            tema: "Brasil Colônia",
            pergunta: "Qual era o principal produto explorado no Brasil Colônia?",
            alternativas: ["Café", "Pau-brasil", "Ouro", "Algodão"],
            correta: 1,
            explicacao: "O pau-brasil era usado para fazer tinta vermelha e foi muito explorado.",
            curiosidade: "O nome 'Brasil' vem da árvore pau-brasil!"
        },
        {
            nivel: 2,
            tema: "Escravidão",
            pergunta: "Quem foi Zumbi dos Palmares?",
            alternativas: ["Um rei português", "Líder quilombola", "Bandeirante", "Jesuíta"],
            correta: 1,
            explicacao: "Zumbi foi líder do Quilombo dos Palmares, lutando contra a escravidão.",
            curiosidade: "O dia 20 de novembro é o Dia da Consciência Negra em sua homenagem!"
        },
        // Independência
        {
            nivel: 2,
            tema: "Independência",
            pergunta: "Quem proclamou a Independência do Brasil?",
            alternativas: ["Dom Pedro I", "Dom Pedro II", "Tiradentes", "Getúlio Vargas"],
            correta: 0,
            explicacao: "Dom Pedro I proclamou a independência às margens do rio Ipiranga em 1822.",
            curiosidade: "Dizem que ele gritou 'Independência ou Morte!'"
        },
        {
            nivel: 2,
            tema: "Independência",
            pergunta: "Em que data comemoramos a Independência do Brasil?",
            alternativas: ["7 de setembro", "15 de novembro", "21 de abril", "12 de outubro"],
            correta: 0,
            explicacao: "7 de setembro de 1822 é o Dia da Independência do Brasil.",
            curiosidade: "Esse é um feriado nacional!"
        },
        // República
        {
            nivel: 2,
            tema: "República",
            pergunta: "Em que ano foi proclamada a República no Brasil?",
            alternativas: ["1822", "1889", "1930", "1964"],
            correta: 1,
            explicacao: "A República foi proclamada em 15 de novembro de 1889.",
            curiosidade: "O Brasil deixou de ser um Império e Dom Pedro II foi exilado!"
        },
        // Inconfidência Mineira
        {
            nivel: 2,
            tema: "Inconfidência",
            pergunta: "Quem foi o mártir da Inconfidência Mineira?",
            alternativas: ["Zumbi", "Tiradentes", "Dom Pedro I", "Padre Feijó"],
            correta: 1,
            explicacao: "Tiradentes foi enforcado em 1792 por lutar pela independência de Minas Gerais.",
            curiosidade: "Tiradentes era dentista, por isso o apelido!"
        },
        // História Antiga
        {
            nivel: 2,
            tema: "Egito Antigo",
            pergunta: "Como eram chamados os reis do Egito Antigo?",
            alternativas: ["Imperadores", "Faraós", "Sultões", "Césares"],
            correta: 1,
            explicacao: "Os reis do Egito eram chamados de Faraós e considerados deuses vivos.",
            curiosidade: "Cleópatra foi a última faraó do Egito!"
        },
        {
            nivel: 2,
            tema: "Grécia Antiga",
            pergunta: "Qual cidade-estado grega era conhecida por seus guerreiros?",
            alternativas: ["Atenas", "Esparta", "Tróia", "Corinto"],
            correta: 1,
            explicacao: "Esparta tinha o exército mais forte da Grécia Antiga.",
            curiosidade: "Os espartanos começavam o treinamento militar aos 7 anos!"
        },
        {
            nivel: 2,
            tema: "Roma Antiga",
            pergunta: "O que eram os gladiadores romanos?",
            alternativas: ["Soldados", "Lutadores de arena", "Políticos", "Artistas"],
            correta: 1,
            explicacao: "Gladiadores lutavam em arenas para entretenimento público.",
            curiosidade: "Muitos gladiadores eram escravos ou prisioneiros de guerra!"
        },
        // Idade Média
        {
            nivel: 2,
            tema: "Idade Média",
            pergunta: "Como eram chamados os guerreiros nobres da Idade Média?",
            alternativas: ["Samurais", "Vikings", "Cavaleiros", "Gladiadores"],
            correta: 2,
            explicacao: "Os cavaleiros eram guerreiros nobres que seguiam o código de cavalaria.",
            curiosidade: "Para se tornar cavaleiro, era necessário um longo treinamento!"
        },
        {
            nivel: 2,
            tema: "Feudalismo",
            pergunta: "O que era um feudo?",
            alternativas: ["Uma arma", "Um castelo", "Propriedade de terra", "Um título"],
            correta: 2,
            explicacao: "Feudo era a propriedade de terra concedida pelo rei aos nobres.",
            curiosidade: "O senhor feudal protegia os camponeses em troca de trabalho!"
        },
        // Grandes Navegações
        {
            nivel: 2,
            tema: "Navegações",
            pergunta: "Quem descobriu o caminho marítimo para as Índias?",
            alternativas: ["Colombo", "Cabral", "Vasco da Gama", "Fernão de Magalhães"],
            correta: 2,
            explicacao: "Vasco da Gama chegou à Índia por mar em 1498.",
            curiosidade: "Isso permitiu o comércio de especiarias com o Oriente!"
        },
        {
            nivel: 2,
            tema: "Navegações",
            pergunta: "Cristóvão Colombo acreditava ter chegado onde?",
            alternativas: ["Brasil", "África", "Índias", "China"],
            correta: 2,
            explicacao: "Colombo pensava ter chegado às Índias, mas na verdade chegou à América!",
            curiosidade: "Por isso chamou os nativos de 'índios'!"
        },
        // Revolução Industrial
        {
            nivel: 3,
            tema: "Revolução Industrial",
            pergunta: "Onde começou a Revolução Industrial?",
            alternativas: ["França", "Inglaterra", "Alemanha", "Estados Unidos"],
            correta: 1,
            explicacao: "A Revolução Industrial começou na Inglaterra no século XVIII.",
            curiosidade: "A máquina a vapor foi uma das principais invenções!"
        },
        // Guerras Mundiais
        {
            nivel: 3,
            tema: "1ª Guerra Mundial",
            pergunta: "Em que ano começou a Primeira Guerra Mundial?",
            alternativas: ["1914", "1918", "1939", "1945"],
            correta: 0,
            explicacao: "A Primeira Guerra Mundial começou em 1914 e terminou em 1918.",
            curiosidade: "Foi chamada de 'A Guerra que acabaria com todas as guerras'!"
        },
        {
            nivel: 3,
            tema: "2ª Guerra Mundial",
            pergunta: "Quem foi o líder nazista na Segunda Guerra Mundial?",
            alternativas: ["Mussolini", "Stalin", "Hitler", "Churchill"],
            correta: 2,
            explicacao: "Adolf Hitler liderou a Alemanha Nazista durante a Segunda Guerra.",
            curiosidade: "A guerra durou de 1939 a 1945."
        },
        // História do Brasil Moderno
        {
            nivel: 2,
            tema: "Getúlio Vargas",
            pergunta: "Quem foi Getúlio Vargas?",
            alternativas: ["Rei", "Presidente", "General", "Poeta"],
            correta: 1,
            explicacao: "Getúlio Vargas foi presidente do Brasil por 15 anos.",
            curiosidade: "Ele criou as leis trabalhistas brasileiras!"
        },
        {
            nivel: 3,
            tema: "Ditadura Militar",
            pergunta: "Em que ano começou a Ditadura Militar no Brasil?",
            alternativas: ["1954", "1964", "1974", "1984"],
            correta: 1,
            explicacao: "A Ditadura Militar começou em 1964 com um golpe militar.",
            curiosidade: "Durou 21 anos, terminando em 1985."
        },
        // Mais questões de História...
        {
            nivel: 1,
            tema: "Símbolos Nacionais",
            pergunta: "Quantas estrelas tem a bandeira do Brasil?",
            alternativas: ["26", "27", "50", "100"],
            correta: 1,
            explicacao: "A bandeira tem 27 estrelas representando os estados e o Distrito Federal.",
            curiosidade: "Cada estrela representa um estado brasileiro!"
        },
        // HISTÓRIA EXPANDIDA - Mais 30 questões
        {
            nivel: 2,
            tema: "Abolição",
            pergunta: "Em que ano foi assinada a Lei Áurea?",
            alternativas: ["1822", "1888", "1889", "1891"],
            correta: 1,
            explicacao: "Lei Áurea foi assinada em 13 de maio de 1888, abolindo a escravidão.",
            curiosidade: "Foi assinada pela Princesa Isabel, última abolição nas Américas!"
        },
        {
            nivel: 2,
            tema: "Proclamação da República",
            pergunta: "Quem proclamou a República no Brasil?",
            alternativas: ["Dom Pedro I", "Marechal Deodoro", "Getúlio Vargas", "Tiradentes"],
            correta: 1,
            explicacao: "Marechal Deodoro da Fonseca proclamou a República em 15/11/1889.",
            curiosidade: "O Brasil deixou de ser Império e Dom Pedro II foi exilado!"
        },
        {
            nivel: 3,
            tema: "Ciclos Econômicos",
            pergunta: "Qual foi o primeiro ciclo econômico do Brasil?",
            alternativas: ["Ouro", "Café", "Pau-brasil", "Borracha"],
            correta: 2,
            explicacao: "Pau-brasil foi o primeiro produto explorado (1500-1530).",
            curiosidade: "Depois vieram: açúcar, ouro, café, borracha..."
        },
        {
            nivel: 2,
            tema: "Capitanias Hereditárias",
            pergunta: "Quem criou as Capitanias Hereditárias?",
            alternativas: ["Pedro Álvares Cabral", "Dom João III", "Tomé de Sousa", "Duque de Caxias"],
            correta: 1,
            explicacao: "Dom João III criou as Capitanias em 1534 para colonizar o Brasil.",
            curiosidade: "Foram 15 capitanias, mas poucas prosperaram!"
        },
        {
            nivel: 3,
            tema: "Bandeirantes",
            pergunta: "Qual era o principal objetivo dos bandeirantes?",
            alternativas: ["Catequizar índios", "Buscar ouro e escravos", "Plantar café", "Construir cidades"],
            correta: 1,
            explicacao: "Bandeirantes adentravam o interior buscando metais preciosos e escravizando indígenas.",
            curiosidade: "Ajudaram a expandir o território brasileiro além do Tratado de Tordesilhas!"
        },
        {
            nivel: 2,
            tema: "Conjuração Mineira",
            pergunta: "Onde ocorreu a Inconfidência Mineira?",
            alternativas: ["Rio de Janeiro", "São Paulo", "Minas Gerais", "Bahia"],
            correta: 2,
            explicacao: "Ocorreu em Minas Gerais (1789), contra impostos abusivos do ouro.",
            curiosidade: "Foi a primeira tentativa organizada de independência!"
        },
        {
            nivel: 3,
            tema: "Período Regencial",
            pergunta: "Por que houve Regências no Brasil?",
            alternativas: ["Dom Pedro I morreu", "Dom Pedro II era criança", "Guerra civil", "Golpe militar"],
            correta: 1,
            explicacao: "Dom Pedro II tinha apenas 5 anos quando assumiu, então houve regências (1831-1840).",
            curiosidade: "Foi um período de muitas revoltas e instabilidade!"
        },
        {
            nivel: 2,
            tema: "Guerra do Paraguai",
            pergunta: "A Guerra do Paraguai ocorreu entre:",
            alternativas: ["1864-1870", "1889-1894", "1822-1825", "1930-1932"],
            correta: 0,
            explicacao: "Guerra do Paraguai (1864-1870): Brasil, Argentina e Uruguai vs Paraguai.",
            curiosidade: "Foi o maior conflito armado da América do Sul!"
        },
        {
            nivel: 3,
            tema: "Tratados",
            pergunta: "O Tratado de Tordesilhas dividia terras entre:",
            alternativas: ["Brasil e Argentina", "Portugal e Espanha", "Inglaterra e França", "Brasil e Paraguai"],
            correta: 1,
            explicacao: "Tratado de 1494 dividiu o mundo entre Portugal e Espanha.",
            curiosidade: "O meridiano passava a 370 léguas de Cabo Verde!"
        },
        {
            nivel: 2,
            tema: "Era Vargas",
            pergunta: "Getúlio Vargas criou qual importante legislação?",
            alternativas: ["CLT", "Constituição", "Código Civil", "Lei de Terras"],
            correta: 0,
            explicacao: "CLT (Consolidação das Leis do Trabalho) foi criada em 1943.",
            curiosidade: "Garantiu direitos como férias, 13º salário e jornada de 8h!"
        },
        {
            nivel: 3,
            tema: "Revolução de 1930",
            pergunta: "A Revolução de 1930 acabou com qual período?",
            alternativas: ["Império", "República Velha", "Ditadura Militar", "Nova República"],
            correta: 1,
            explicacao: "Fim da República Velha (café com leite) e início da Era Vargas.",
            curiosidade: "Alternância entre presidentes de SP (café) e MG (leite) acabou!"
        },
        {
            nivel: 2,
            tema: "Semana de Arte Moderna",
            pergunta: "A Semana de Arte Moderna ocorreu em que ano?",
            alternativas: ["1888", "1922", "1930", "1945"],
            correta: 1,
            explicacao: "1922, no Teatro Municipal de São Paulo, revolucionou a arte brasileira.",
            curiosidade: "Participaram: Mário de Andrade, Oswald de Andrade, Tarsila do Amaral, Villa-Lobos!"
        },
        {
            nivel: 3,
            tema: "Estado Novo",
            pergunta: "O Estado Novo de Vargas foi caracterizado por:",
            alternativas: ["Democracia plena", "Ditadura", "Monarquia", "Anarquia"],
            correta: 1,
            explicacao: "Estado Novo (1937-1945) foi uma ditadura com censura e centralização.",
            curiosidade: "Vargas fechou o Congresso e cancelou eleições!"
        },
        {
            nivel: 2,
            tema: "Segunda Guerra Mundial",
            pergunta: "O Brasil lutou ao lado de quem na 2ª Guerra?",
            alternativas: ["Eixo (Alemanha)", "Aliados (EUA)", "Neutro", "Não participou"],
            correta: 1,
            explicacao: "Brasil enviou a FEB (Força Expedicionária Brasileira) para lutar com os Aliados.",
            curiosidade: "Mais de 25 mil soldados brasileiros lutaram na Itália!"
        },
        {
            nivel: 3,
            tema: "JK - Plano de Metas",
            pergunta: "Qual o lema de Juscelino Kubitschek?",
            alternativas: ["Ordem e Progresso", "50 anos em 5", "Brasil Grande", "Marcha para o Oeste"],
            correta: 1,
            explicacao: "'50 anos em 5': meta de desenvolver o Brasil rapidamente.",
            curiosidade: "JK construiu Brasília e trouxe a indústria automobilística!"
        },
        {
            nivel: 2,
            tema: "Construção de Brasília",
            pergunta: "Brasília foi inaugurada em:",
            alternativas: ["1950", "1960", "1970", "1980"],
            correta: 1,
            explicacao: "Brasília foi inaugurada em 21 de abril de 1960.",
            curiosidade: "Foi construída em apenas 3 anos e 10 meses!"
        },
        {
            nivel: 3,
            tema: "Golpe de 1964",
            pergunta: "O golpe militar de 1964 derrubou qual presidente?",
            alternativas: ["Getúlio Vargas", "JK", "João Goulart", "Jânio Quadros"],
            correta: 2,
            explicacao: "João Goulart (Jango) foi deposto pelo golpe militar em 31/03/1964.",
            curiosidade: "Iniciou 21 anos de ditadura militar no Brasil!"
        },
        {
            nivel: 2,
            tema: "AI-5",
            pergunta: "O AI-5 foi o ato mais repressivo da ditadura. Ano:",
            alternativas: ["1964", "1968", "1979", "1985"],
            correta: 1,
            explicacao: "AI-5 (Ato Institucional nº 5) foi decretado em dezembro de 1968.",
            curiosidade: "Fechou o Congresso, censurou imprensa e suspendeu direitos!"
        },
        {
            nivel: 3,
            tema: "Diretas Já",
            pergunta: "Movimento 'Diretas Já' pedia:",
            alternativas: ["Fim da escravidão", "Eleições diretas", "Independência", "Abolição da monarquia"],
            correta: 1,
            explicacao: "Movimento de 1984 que pedia eleições diretas para presidente.",
            curiosidade: "Reuniu milhões de pessoas nas ruas! Mas a emenda não passou..."
        },
        {
            nivel: 2,
            tema: "Nova República",
            pergunta: "Primeiro presidente civil após a ditadura:",
            alternativas: ["Tancredo Neves", "José Sarney", "Fernando Collor", "Itamar Franco"],
            correta: 1,
            explicacao: "José Sarney (1985-1990) assumiu pois Tancredo faleceu antes de tomar posse.",
            curiosidade: "Tancredo foi eleito indiretamente mas não chegou a governar!"
        },
        {
            nivel: 3,
            tema: "Constituição de 1988",
            pergunta: "A Constituição de 1988 é chamada de:",
            alternativas: ["Republicana", "Imperial", "Cidadã", "Militar"],
            correta: 2,
            explicacao: "Constituição Cidadã por garantir amplos direitos sociais.",
            curiosidade: "É a 7ª constituição do Brasil e está em vigor!"
        },
        {
            nivel: 2,
            tema: "Plano Real",
            pergunta: "O Plano Real foi criado em qual governo?",
            alternativas: ["Sarney", "Collor", "Itamar Franco", "FHC"],
            correta: 2,
            explicacao: "Criado em 1994 no governo Itamar Franco, com FHC como ministro.",
            curiosidade: "Acabou com a hiperinflação que assolava o Brasil!"
        },
        {
            nivel: 3,
            tema: "Impeachment",
            pergunta: "Primeiro presidente brasileiro a sofrer impeachment:",
            alternativas: ["Getúlio Vargas", "Fernando Collor", "Dilma Rousseff", "Jânio Quadros"],
            correta: 1,
            explicacao: "Fernando Collor sofreu impeachment em 1992 por corrupção.",
            curiosidade: "O movimento foi liderado pelos 'caras pintadas' (jovens estudantes)!"
        },
        {
            nivel: 2,
            tema: "Egito - Pirâmides",
            pergunta: "As pirâmides eram usadas como:",
            alternativas: ["Templos", "Túmulos", "Palácios", "Fortalezas"],
            correta: 1,
            explicacao: "Pirâmides eram túmulos dos faraós, com suas riquezas.",
            curiosidade: "A Grande Pirâmide de Gizé tem mais de 2,3 milhões de blocos!"
        },
        {
            nivel: 3,
            tema: "Mesopotâmia",
            pergunta: "Mesopotâmia significa 'terra entre rios'. Quais rios?",
            alternativas: ["Nilo e Tigre", "Tigre e Eufrates", "Amazonas e Paraná", "Reno e Danúbio"],
            correta: 1,
            explicacao: "Mesopotâmia fica entre os rios Tigre e Eufrates (atual Iraque).",
            curiosidade: "Berço da civilização: lá inventaram a escrita (cuneiforme)!"
        },
        {
            nivel: 2,
            tema: "Grécia - Democracia",
            pergunta: "Qual cidade criou a democracia?",
            alternativas: ["Roma", "Atenas", "Esparta", "Tróia"],
            correta: 1,
            explicacao: "Atenas criou a democracia no século V a.C.",
            curiosidade: "Mas só homens livres votavam, mulheres e escravos não!"
        },
        {
            nivel: 3,
            tema: "Roma - Império",
            pergunta: "Júlio César foi assassinado em que data?",
            alternativas: ["15 de março", "7 de setembro", "21 de abril", "25 de dezembro"],
            correta: 0,
            explicacao: "Idos de março (15/03/44 a.C.), traído por Brutus e outros senadores.",
            curiosidade: "'Et tu, Brute?' (Até tu, Brutus?) foram suas últimas palavras!"
        },
        {
            nivel: 2,
            tema: "Idade Média - Peste Negra",
            pergunta: "A Peste Negra matou cerca de:",
            alternativas: ["1 milhão", "10 milhões", "50 milhões", "100 milhões"],
            correta: 2,
            explicacao: "Matou cerca de 1/3 da população europeia (~50 milhões) no século XIV.",
            curiosidade: "Foi transmitida por pulgas de ratos!"
        },
        {
            nivel: 3,
            tema: "Renascimento",
            pergunta: "Quem pintou a Mona Lisa?",
            alternativas: ["Michelangelo", "Rafael", "Leonardo da Vinci", "Donatello"],
            correta: 2,
            explicacao: "Leonardo da Vinci pintou entre 1503-1519.",
            curiosidade: "Está no Museu do Louvre, em Paris, desde 1797!"
        }
    ],

    // 🌍 GEOGRAFIA - 50 questões
    geografia: [
        // Brasil - Regiões
        {
            nivel: 1,
            tema: "Regiões do Brasil",
            pergunta: "Quantas regiões tem o Brasil?",
            alternativas: ["3", "5", "7", "10"],
            correta: 1,
            explicacao: "O Brasil é dividido em 5 regiões: Norte, Nordeste, Centro-Oeste, Sudeste e Sul.",
            curiosidade: "Essa divisão foi feita pelo IBGE!"
        },
        {
            nivel: 1,
            tema: "Regiões",
            pergunta: "Qual é a maior região do Brasil em área?",
            alternativas: ["Sul", "Nordeste", "Norte", "Sudeste"],
            correta: 2,
            explicacao: "A região Norte é a maior, ocupando 45% do território brasileiro!",
            curiosidade: "A Amazônia está localizada principalmente na região Norte!"
        },
        {
            nivel: 1,
            tema: "Capitais",
            pergunta: "Qual é a capital do Brasil?",
            alternativas: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
            correta: 2,
            explicacao: "Brasília é a capital federal do Brasil desde 1960.",
            curiosidade: "Brasília foi planejada e construída em apenas 3 anos!"
        },
        {
            nivel: 2,
            tema: "Estados",
            pergunta: "Quantos estados tem o Brasil?",
            alternativas: ["24", "26", "27", "28"],
            correta: 1,
            explicacao: "O Brasil tem 26 estados mais o Distrito Federal, totalizando 27 unidades federativas.",
            curiosidade: "O menor estado é Sergipe e o maior é o Amazonas!"
        },
        // Relevo e Hidrografia
        {
            nivel: 2,
            tema: "Rios",
            pergunta: "Qual é o maior rio do mundo em volume de água?",
            alternativas: ["Nilo", "Amazonas", "Mississipi", "Yangtzé"],
            correta: 1,
            explicacao: "O Rio Amazonas é o maior em volume de água do planeta!",
            curiosidade: "Ele despeja 200 mil m³ de água por segundo no mar!"
        },
        {
            nivel: 2,
            tema: "Relevo",
            pergunta: "Como se chama o ponto mais alto de uma montanha?",
            alternativas: ["Vale", "Pico", "Planalto", "Planície"],
            correta: 1,
            explicacao: "O ponto mais alto de uma montanha é chamado de pico ou cume.",
            curiosidade: "O pico mais alto do mundo é o Monte Everest (8.849m)!"
        },
        {
            nivel: 2,
            tema: "Biomas",
            pergunta: "Qual é o maior bioma brasileiro?",
            alternativas: ["Cerrado", "Caatinga", "Amazônia", "Mata Atlântica"],
            correta: 2,
            explicacao: "A Amazônia é o maior bioma brasileiro, cobrindo 49% do território!",
            curiosidade: "É também a maior floresta tropical do mundo!"
        },
        // Clima
        {
            nivel: 2,
            tema: "Clima",
            pergunta: "Qual clima é predominante no Brasil?",
            alternativas: ["Polar", "Temperado", "Tropical", "Desértico"],
            correta: 2,
            explicacao: "O clima tropical predomina no Brasil, caracterizado por ser quente e úmido.",
            curiosidade: "Por isso temos tantas praias e florestas tropicais!"
        },
        {
            nivel: 2,
            tema: "Estações",
            pergunta: "Quantas estações do ano existem?",
            alternativas: ["2", "3", "4", "5"],
            correta: 2,
            explicacao: "São 4 estações: Primavera, Verão, Outono e Inverno.",
            curiosidade: "No Brasil, as estações são menos definidas que na Europa!"
        },
        // Continentes e Oceanos
        {
            nivel: 1,
            tema: "Continentes",
            pergunta: "Quantos continentes existem no mundo?",
            alternativas: ["5", "6", "7", "8"],
            correta: 1,
            explicacao: "Existem 6 continentes: África, América, Ásia, Europa, Oceania e Antártida.",
            curiosidade: "Alguns consideram a América como dois continentes!"
        },
        {
            nivel: 1,
            tema: "Oceanos",
            pergunta: "Qual é o maior oceano do mundo?",
            alternativas: ["Atlântico", "Índico", "Pacífico", "Ártico"],
            correta: 2,
            explicacao: "O Oceano Pacífico é o maior, cobrindo 1/3 da superfície terrestre!",
            curiosidade: "Ele é maior que todos os continentes juntos!"
        },
        {
            nivel: 2,
            tema: "Continentes",
            pergunta: "Qual é o maior continente em área?",
            alternativas: ["África", "Ásia", "América", "Europa"],
            correta: 1,
            explicacao: "A Ásia é o maior continente, com 44,5 milhões de km²!",
            curiosidade: "A Ásia também tem a maior população: mais de 4 bilhões!"
        },
        // Países
        {
            nivel: 2,
            tema: "Países",
            pergunta: "Qual é o maior país do mundo em área?",
            alternativas: ["China", "Estados Unidos", "Rússia", "Canadá"],
            correta: 2,
            explicacao: "A Rússia é o maior país do mundo com 17 milhões de km²!",
            curiosidade: "A Rússia se estende por 11 fusos horários!"
        },
        {
            nivel: 2,
            tema: "Países",
            pergunta: "Qual é o país mais populoso do mundo?",
            alternativas: ["Índia", "China", "Estados Unidos", "Brasil"],
            correta: 1,
            explicacao: "A China tem mais de 1,4 bilhões de habitantes!",
            curiosidade: "A Índia está quase alcançando a China em população!"
        },
        {
            nivel: 1,
            tema: "América do Sul",
            pergunta: "Qual é o maior país da América do Sul?",
            alternativas: ["Argentina", "Brasil", "Peru", "Colômbia"],
            correta: 1,
            explicacao: "O Brasil ocupa quase metade da América do Sul!",
            curiosidade: "O Brasil faz fronteira com todos os países sul-americanos, exceto Chile e Equador!"
        },
        // Coordenadas Geográficas
        {
            nivel: 3,
            tema: "Coordenadas",
            pergunta: "Como se chamam as linhas horizontais imaginárias da Terra?",
            alternativas: ["Meridianos", "Paralelos", "Equadores", "Trópicos"],
            correta: 1,
            explicacao: "Os paralelos são linhas horizontais que medem a latitude.",
            curiosidade: "O principal paralelo é a Linha do Equador (latitude 0°)!"
        },
        {
            nivel: 3,
            tema: "Coordenadas",
            pergunta: "O meridiano de Greenwich define:",
            alternativas: ["A latitude", "A longitude", "O equador", "Os pólos"],
            correta: 1,
            explicacao: "O Meridiano de Greenwich (longitude 0°) divide o mundo em Leste e Oeste.",
            curiosidade: "Ele passa por Londres, na Inglaterra!"
        },
        // Fenômenos Naturais
        {
            nivel: 2,
            tema: "Fenômenos",
            pergunta: "O que causa as marés?",
            alternativas: ["O vento", "A Lua", "O Sol", "As chuvas"],
            correta: 1,
            explicacao: "A gravidade da Lua (e em menor parte do Sol) causa as marés.",
            curiosidade: "Existem duas marés altas e duas baixas por dia!"
        },
        {
            nivel: 2,
            tema: "Vulcões",
            pergunta: "O que é lava?",
            alternativas: ["Água quente", "Magma na superfície", "Rocha", "Nuvem"],
            correta: 1,
            explicacao: "Lava é o magma (rocha derretida) que sai do vulcão.",
            curiosidade: "A lava pode chegar a 1.200°C de temperatura!"
        },
        // Urbanização
        {
            nivel: 2,
            tema: "População",
            pergunta: "Qual é a cidade mais populosa do Brasil?",
            alternativas: ["Rio de Janeiro", "Brasília", "São Paulo", "Salvador"],
            correta: 2,
            explicacao: "São Paulo tem mais de 12 milhões de habitantes!",
            curiosidade: "A região metropolitana de SP tem mais de 21 milhões!"
        },
        // Mais questões de Geografia...
        {
            nivel: 1,
            tema: "Pontos Cardeais",
            pergunta: "Quais são os 4 pontos cardeais?",
            alternativas: ["N, S, E, O", "L, O, N, S", "A, B, C, D", "1, 2, 3, 4"],
            correta: 0,
            explicacao: "Os pontos cardeais são: Norte, Sul, Leste e Oeste.",
            curiosidade: "A bússola aponta sempre para o Norte magnético!"
        },
        // GEOGRAFIA EXPANDIDA - Mais 30 questões
        {
            nivel: 2,
            tema: "Cartografia",
            pergunta: "Qual é a linha imaginária que divide a Terra em Norte e Sul?",
            alternativas: ["Trópico de Capricórnio", "Meridiano de Greenwich", "Linha do Equador", "Trópico de Câncer"],
            correta: 2,
            explicacao: "A Linha do Equador (latitude 0°) divide a Terra em Hemisfério Norte e Sul.",
            curiosidade: "O Brasil é atravessado pela Linha do Equador!"
        },
        {
            nivel: 3,
            tema: "Fusos Horários",
            pergunta: "Quantos fusos horários o Brasil possui?",
            alternativas: ["1", "2", "3", "4"],
            correta: 3,
            explicacao: "Brasil tem 4 fusos horários (de UTC-5 a UTC-2).",
            curiosidade: "Quando é meio-dia em Brasília, são 10h no Acre!"
        },
        {
            nivel: 2,
            tema: "Relevo - Planície",
            pergunta: "Qual a maior planície do Brasil?",
            alternativas: ["Planície Costeira", "Planície Amazônica", "Planície do Pantanal", "Planície Gaúcha"],
            correta: 1,
            explicacao: "Planície Amazônica é a maior, com cerca de 2 milhões de km².",
            curiosidade: "É também a maior planície fluvial do mundo!"
        },
        {
            nivel: 3,
            tema: "Hidrografia",
            pergunta: "Qual o rio mais extenso inteiramente em território brasileiro?",
            alternativas: ["Rio Amazonas", "Rio São Francisco", "Rio Paraná", "Rio Tocantins"],
            correta: 1,
            explicacao: "Rio São Francisco tem 2.814 km totalmente no Brasil.",
            curiosidade: "É chamado de 'Velho Chico' e integra o Nordeste!"
        },
        {
            nivel: 2,
            tema: "Vegetação",
            pergunta: "Qual bioma é conhecido como savana brasileira?",
            alternativas: ["Amazônia", "Cerrado", "Caatinga", "Pampa"],
            correta: 1,
            explicacao: "Cerrado é a savana brasileira, com árvores baixas e retorcidas.",
            curiosidade: "Segundo maior bioma do Brasil, com 2 milhões de km²!"
        },
        {
            nivel: 3,
            tema: "Clima Equatorial",
            pergunta: "Características do clima equatorial:",
            alternativas: ["Quente e seco", "Quente e úmido", "Frio e úmido", "Temperado"],
            correta: 1,
            explicacao: "Clima equatorial: quente o ano todo, chuvas abundantes.",
            curiosidade: "Temperaturas médias acima de 25°C o ano todo!"
        },
        {
            nivel: 2,
            tema: "População Regional",
            pergunta: "Qual a região mais populosa do Brasil?",
            alternativas: ["Norte", "Nordeste", "Sudeste", "Sul"],
            correta: 2,
            explicacao: "Sudeste concentra mais de 40% da população brasileira.",
            curiosidade: "São Paulo é o estado mais populoso (46 milhões)!"
        },
        {
            nivel: 3,
            tema: "Urbanização",
            pergunta: "Migração do campo para a cidade chama-se:",
            alternativas: ["Êxodo urbano", "Êxodo rural", "Imigração", "Emigração"],
            correta: 1,
            explicacao: "Êxodo rural: migração do campo (rural) para a cidade (urbano).",
            curiosidade: "Brasil passou de rural a urbano após os anos 1960!"
        },
        {
            nivel: 2,
            tema: "Agropecuária",
            pergunta: "Brasil é maior produtor mundial de:",
            alternativas: ["Trigo", "Café", "Arroz", "Batata"],
            correta: 1,
            explicacao: "Brasil é o maior produtor e exportador de café do mundo.",
            curiosidade: "Produz cerca de 1/3 do café mundial!"
        },
        {
            nivel: 3,
            tema: "Indústria",
            pergunta: "Qual polo industrial concentra mais fábricas no Brasil?",
            alternativas: ["Manaus", "ABC Paulista", "Recife", "Porto Alegre"],
            correta: 1,
            explicacao: "ABC Paulista (Santo André, São Bernardo, São Caetano) é o maior polo.",
            curiosidade: "Concentra indústrias automobilísticas e metalúrgicas!"
        },
        {
            nivel: 2,
            tema: "Energia",
            pergunta: "Principal fonte de energia do Brasil:",
            alternativas: ["Carvão", "Petróleo", "Hidrelétrica", "Nuclear"],
            correta: 2,
            explicacao: "Hidrelétricas geram mais de 60% da energia brasileira.",
            curiosidade: "Itaipu é a 2ª maior hidrelétrica do mundo!"
        },
        {
            nivel: 3,
            tema: "Coordenadas Geográficas",
            pergunta: "Latitude mede distância em relação a:",
            alternativas: ["Polo Norte", "Linha do Equador", "Meridiano de Greenwich", "Trópicos"],
            correta: 1,
            explicacao: "Latitude vai de 0° (Equador) a 90° (polos).",
            curiosidade: "Longitude mede em relação ao Meridiano de Greenwich!"
        },
        {
            nivel: 2,
            tema: "Escala Cartográfica",
            pergunta: "Em um mapa de escala 1:100.000, 1 cm representa:",
            alternativas: ["100 m", "1 km", "10 km", "100 km"],
            correta: 1,
            explicacao: "1 cm = 100.000 cm = 1.000 m = 1 km.",
            curiosidade: "Quanto menor o denominador, maior o detalhe!"
        },
        {
            nivel: 3,
            tema: "Geopolítica",
            pergunta: "MERCOSUL é um bloco econômico de:",
            alternativas: ["Europa", "América do Sul", "Ásia", "África"],
            correta: 1,
            explicacao: "MERCOSUL: Brasil, Argentina, Paraguai, Uruguai (e associados).",
            curiosidade: "Criado em 1991 para integração econômica!"
        },
        {
            nivel: 2,
            tema: "Recursos Minerais",
            pergunta: "Qual estado é o maior produtor de minério de ferro?",
            alternativas: ["São Paulo", "Rio de Janeiro", "Minas Gerais", "Bahia"],
            correta: 2,
            explicacao: "Minas Gerais concentra as maiores reservas e produção.",
            curiosidade: "O nome 'Minas Gerais' vem das minas de ouro!"
        },
        {
            nivel: 3,
            tema: "Agricultura Sustentável",
            pergunta: "Rotação de culturas serve para:",
            alternativas: ["Aumentar preços", "Preservar solo", "Reduzir produção", "Facilitar colheita"],
            correta: 1,
            explicacao: "Alternar culturas preserva nutrientes do solo e reduz pragas.",
            curiosidade: "Prática milenar usada desde a agricultura antiga!"
        },
        {
            nivel: 2,
            tema: "Desmatamento",
            pergunta: "Qual bioma mais sofre com desmatamento?",
            alternativas: ["Pampa", "Pantanal", "Amazônia", "Mata Atlântica"],
            correta: 2,
            explicacao: "Amazônia perde milhares de km² por ano com desmatamento.",
            curiosidade: "Já perdeu cerca de 20% de sua área original!"
        },
        {
            nivel: 3,
            tema: "Transporte",
            pergunta: "Qual modal de transporte predomina no Brasil?",
            alternativas: ["Ferroviário", "Rodoviário", "Aquaviário", "Aéreo"],
            correta: 1,
            explicacao: "Mais de 60% do transporte de carga é rodoviário.",
            curiosidade: "Brasil tem mais de 1,7 milhão de km de rodovias!"
        },
        {
            nivel: 2,
            tema: "Zona Rural vs Urbana",
            pergunta: "Mais de 80% dos brasileiros vivem em:",
            alternativas: ["Zona rural", "Zona urbana", "Florestas", "Ilhas"],
            correta: 1,
            explicacao: "Cerca de 85% da população vive em cidades.",
            curiosidade: "Há 100 anos, a maioria vivia no campo!"
        },
        {
            nivel: 3,
            tema: "Fronteiras",
            pergunta: "Brasil faz fronteira com quantos países?",
            alternativas: ["5", "7", "10", "12"],
            correta: 2,
            explicacao: "Brasil faz fronteira com 10 países sul-americanos.",
            curiosidade: "Só não faz fronteira com Chile e Equador!"
        },
        {
            nivel: 2,
            tema: "Tempo vs Clima",
            pergunta: "Diferença entre tempo e clima:",
            alternativas: ["São a mesma coisa", "Tempo é momentâneo, clima é médio", "Clima é diário", "Tempo é anual"],
            correta: 1,
            explicacao: "Tempo: condição atmosférica momentânea. Clima: padrão de longo prazo.",
            curiosidade: "Tempo muda todos os dias, clima é a média de anos!"
        },
        {
            nivel: 3,
            tema: "Erosão",
            pergunta: "Principal agente de erosão do solo:",
            alternativas: ["Vento", "Água", "Fogo", "Terremotos"],
            correta: 1,
            explicacao: "Água da chuva é o principal agente erosivo no Brasil.",
            curiosidade: "Pode remover toneladas de solo por ano!"
        },
        {
            nivel: 2,
            tema: "Amazônia Legal",
            pergunta: "Quantos estados brasileiros têm Floresta Amazônica?",
            alternativas: ["3", "5", "7", "9"],
            correta: 3,
            explicacao: "9 estados: Acre, Amapá, Amazonas, Pará, Rondônia, Roraima, Tocantins, Mato Grosso, Maranhão.",
            curiosidade: "Amazônia Legal corresponde a 59% do território brasileiro!"
        },
        {
            nivel: 3,
            tema: "Oceanos",
            pergunta: "Qual oceano banha a costa brasileira?",
            alternativas: ["Pacífico", "Atlântico", "Índico", "Ártico"],
            correta: 1,
            explicacao: "Oceano Atlântico banha toda costa brasileira (~7.500 km).",
            curiosidade: "Brasil tem a maior costa do Atlântico Sul!"
        },
        {
            nivel: 2,
            tema: "Ilhas",
            pergunta: "Qual é a maior ilha do Brasil?",
            alternativas: ["Fernando de Noronha", "Ilha de Marajó", "Ilha Grande", "Ilhabela"],
            correta: 1,
            explicacao: "Ilha de Marajó (Pará) tem 40.100 km², maior que a Suíça!",
            curiosidade: "É a maior ilha fluviomarinha do mundo!"
        },
        {
            nivel: 3,
            tema: "Continentes",
            pergunta: "Maior continente do mundo:",
            alternativas: ["África", "América", "Ásia", "Europa"],
            correta: 2,
            explicacao: "Ásia tem 44,5 milhões de km², 30% das terras emersas.",
            curiosidade: "Concentra mais de 60% da população mundial!"
        },
        {
            nivel: 2,
            tema: "Pontos Extremos",
            pergunta: "Ponto mais ao norte do Brasil:",
            alternativas: ["Amapá", "Amazonas", "Roraima", "Pará"],
            correta: 2,
            explicacao: "Monte Caburaí, em Roraima, a 5°16'N.",
            curiosidade: "É o único ponto do Brasil no Hemisfério Norte!"
        },
        {
            nivel: 3,
            tema: "Movimentos da Terra",
            pergunta: "Movimento responsável pelas estações do ano:",
            alternativas: ["Rotação", "Translação", "Nutação", "Precessão"],
            correta: 1,
            explicacao: "Translação (ao redor do Sol) causa as estações.",
            curiosidade: "Dura 365 dias e 6 horas (por isso ano bissexto)!"
        },
        {
            nivel: 2,
            tema: "Meio Ambiente",
            pergunta: "Reciclagem de 1 tonelada de papel salva quantas árvores?",
            alternativas: ["5", "10", "15", "20"],
            correta: 2,
            explicacao: "Aproximadamente 15 árvores são poupadas.",
            curiosidade: "E economiza 26 mil litros de água!"
        }
    ],

    // 🔬 CIÊNCIAS - 50 questões
    ciencias: [
        // Corpo Humano
        {
            nivel: 1,
            tema: "Corpo Humano",
            pergunta: "Quantos ossos tem o corpo humano adulto?",
            alternativas: ["106", "206", "306", "406"],
            correta: 1,
            explicacao: "O corpo humano adulto tem 206 ossos!",
            curiosidade: "Bebês nascem com cerca de 300 ossos, que se fundem ao crescer!"
        },
        {
            nivel: 1,
            tema: "Sentidos",
            pergunta: "Quantos sentidos o ser humano tem?",
            alternativas: ["3", "5", "7", "10"],
            correta: 1,
            explicacao: "Os 5 sentidos são: visão, audição, olfato, paladar e tato.",
            curiosidade: "Alguns cientistas dizem que temos mais de 20 sentidos!"
        },
        {
            nivel: 2,
            tema: "Sistema Digestivo",
            pergunta: "Onde começa a digestão dos alimentos?",
            alternativas: ["Estômago", "Boca", "Intestino", "Esôfago"],
            correta: 1,
            explicacao: "A digestão começa na boca, com a mastigação e a saliva!",
            curiosidade: "A saliva contém enzimas que começam a quebrar os alimentos!"
        },
        {
            nivel: 2,
            tema: "Circulação",
            pergunta: "Qual órgão bombeia o sangue pelo corpo?",
            alternativas: ["Pulmão", "Fígado", "Coração", "Estômago"],
            correta: 2,
            explicacao: "O coração bombeia sangue para todo o corpo através dos vasos sanguíneos.",
            curiosidade: "O coração bate cerca de 100 mil vezes por dia!"
        },
        {
            nivel: 2,
            tema: "Respiração",
            pergunta: "Qual gás nós inspiramos do ar?",
            alternativas: ["Gás carbônico", "Oxigênio", "Nitrogênio", "Hidrogênio"],
            correta: 1,
            explicacao: "Inspiramos oxigênio (O₂) e expiramos gás carbônico (CO₂).",
            curiosidade: "O ar tem 21% de oxigênio e 78% de nitrogênio!"
        },
        // Animais
        {
            nivel: 1,
            tema: "Animais",
            pergunta: "Qual animal é o maior do planeta?",
            alternativas: ["Elefante", "Tubarão", "Baleia Azul", "Dinossauro"],
            correta: 2,
            explicacao: "A Baleia Azul pode chegar a 30 metros e pesar 180 toneladas!",
            curiosidade: "O coração de uma baleia azul é do tamanho de um carro!"
        },
        {
            nivel: 1,
            tema: "Classificação",
            pergunta: "Animais que nascem de ovos são chamados de:",
            alternativas: ["Mamíferos", "Ovíparos", "Carnívoros", "Herbívoros"],
            correta: 1,
            explicacao: "Ovíparos são animais que botam ovos, como aves e répteis.",
            curiosidade: "O ornitorrinco é um mamífero que bota ovos!"
        },
        {
            nivel: 2,
            tema: "Cadeia Alimentar",
            pergunta: "Como são chamados os animais que comem apenas plantas?",
            alternativas: ["Carnívoros", "Herbívoros", "Onívoros", "Decompositores"],
            correta: 1,
            explicacao: "Herbívoros se alimentam apenas de vegetais, como vacas e coelhos.",
            curiosidade: "Carní = carne / Herbi = plantas / Oní = tudo"
        },
        {
            nivel: 2,
            tema: "Insetos",
            pergunta: "Quantas patas tem um inseto?",
            alternativas: ["4", "6", "8", "10"],
            correta: 1,
            explicacao: "Todos os insetos têm 6 patas (3 pares)!",
            curiosidade: "Aranhas não são insetos, são aracnídeos e têm 8 patas!"
        },
        // Plantas
        {
            nivel: 1,
            tema: "Plantas",
            pergunta: "Como se chama o processo que as plantas usam para fazer alimento?",
            alternativas: ["Respiração", "Fotossíntese", "Digestão", "Transpiração"],
            correta: 1,
            explicacao: "Na fotossíntese, as plantas usam luz solar, água e CO₂ para produzir glicose e O₂.",
            curiosidade: "As plantas produzem o oxigênio que respiramos!"
        },
        {
            nivel: 2,
            tema: "Partes da Planta",
            pergunta: "Qual parte da planta absorve água e nutrientes do solo?",
            alternativas: ["Folha", "Caule", "Raiz", "Flor"],
            correta: 2,
            explicacao: "As raízes absorvem água e minerais do solo e fixam a planta.",
            curiosidade: "Algumas raízes podem ser comestíveis, como cenoura e batata!"
        },
        {
            nivel: 2,
            tema: "Reprodução",
            pergunta: "O que as abelhas transportam de flor em flor?",
            alternativas: ["Água", "Pólen", "Folhas", "Sementes"],
            correta: 1,
            explicacao: "As abelhas transportam pólen, ajudando na reprodução das plantas!",
            curiosidade: "Esse processo é chamado de polinização!"
        },
        // Física Básica
        {
            nivel: 2,
            tema: "Estados da Matéria",
            pergunta: "Quais são os 3 estados físicos da água?",
            alternativas: ["Frio, morno, quente", "Sólido, líquido, gasoso", "Doce, salgado, puro", "Grande, médio, pequeno"],
            correta: 1,
            explicacao: "Água pode ser: gelo (sólido), água (líquido) ou vapor (gasoso).",
            curiosidade: "Existe um 4º estado: plasma, encontrado no Sol!"
        },
        {
            nivel: 2,
            tema: "Temperatura",
            pergunta: "A que temperatura a água ferve?",
            alternativas: ["0°C", "50°C", "100°C", "200°C"],
            correta: 2,
            explicacao: "A água ferve a 100°C ao nível do mar.",
            curiosidade: "Em lugares altos (menor pressão), a água ferve antes dos 100°C!"
        },
        {
            nivel: 2,
            tema: "Densidade",
            pergunta: "Por que o gelo flutua na água?",
            alternativas: ["É mais quente", "É mais leve", "É transparente", "É frio"],
            correta: 1,
            explicacao: "O gelo é menos denso que a água líquida, por isso flutua!",
            curiosidade: "Essa propriedade é rara e essencial para a vida aquática!"
        },
        // Sistema Solar
        {
            nivel: 1,
            tema: "Sistema Solar",
            pergunta: "Quantos planetas tem o Sistema Solar?",
            alternativas: ["7", "8", "9", "10"],
            correta: 1,
            explicacao: "São 8 planetas: Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano e Netuno.",
            curiosidade: "Plutão era considerado planeta, mas foi reclassificado em 2006!"
        },
        {
            nivel: 1,
            tema: "Planetas",
            pergunta: "Qual é o planeta mais próximo do Sol?",
            alternativas: ["Terra", "Vênus", "Mercúrio", "Marte"],
            correta: 2,
            explicacao: "Mercúrio é o planeta mais próximo do Sol.",
            curiosidade: "Mercúrio tem temperaturas extremas: 430°C de dia e -180°C à noite!"
        },
        {
            nivel: 2,
            tema: "Terra e Lua",
            pergunta: "Quanto tempo a Terra leva para dar uma volta completa no Sol?",
            alternativas: ["1 dia", "1 mês", "1 ano", "1 século"],
            correta: 2,
            explicacao: "A Terra leva 365 dias (1 ano) para completar uma órbita ao redor do Sol.",
            curiosidade: "Um dia é o tempo que a Terra leva para girar em torno de si mesma!"
        },
        {
            nivel: 2,
            tema: "Lua",
            pergunta: "Quantas fases a Lua tem?",
            alternativas: ["2", "4", "6", "8"],
            correta: 1,
            explicacao: "A Lua tem 4 fases principais: Nova, Crescente, Cheia e Minguante.",
            curiosidade: "Cada fase dura cerca de 7 dias!"
        },
        // Energia
        {
            nivel: 2,
            tema: "Energia",
            pergunta: "Qual é a principal fonte de energia da Terra?",
            alternativas: ["Vento", "Sol", "Petróleo", "Água"],
            correta: 1,
            explicacao: "O Sol é a principal fonte de energia da Terra!",
            curiosidade: "O Sol fornece luz, calor e energia para a fotossíntese!"
        },
        {
            nivel: 3,
            tema: "Eletricidade",
            pergunta: "Quem descobriu a eletricidade?",
            alternativas: ["Einstein", "Newton", "Benjamin Franklin", "Tesla"],
            correta: 2,
            explicacao: "Benjamin Franklin estudou a eletricidade com sua famosa experiência da pipa.",
            curiosidade: "Ele provou que raios são descargas elétricas!"
        },
        // Mais questões de Ciências...
        {
            nivel: 1,
            tema: "Água",
            pergunta: "Qual porcentagem da Terra é coberta por água?",
            alternativas: ["30%", "50%", "70%", "90%"],
            correta: 2,
            explicacao: "Cerca de 70% da superfície da Terra é coberta por água!",
            curiosidade: "Por isso nosso planeta é chamado de 'Planeta Água'!"
        },
        // CIÊNCIAS EXPANDIDA - Mais 30 questões
        {
            nivel: 2,
            tema: "Células",
            pergunta: "Qual é a menor unidade viva dos seres vivos?",
            alternativas: ["Átomo", "Molécula", "Célula", "Tecido"],
            correta: 2,
            explicacao: "A célula é a menor unidade estrutural e funcional dos seres vivos.",
            curiosidade: "Seu corpo tem cerca de 37 trilhões de células!"
        },
        {
            nivel: 3,
            tema: "DNA",
            pergunta: "DNA significa:",
            alternativas: ["Ácido Desoxirribonucleico", "Dupla Nucleotídica Ativa", "Dado Núcleo Atômico", "Divisão Natural Automática"],
            correta: 0,
            explicacao: "DNA é a sigla para Ácido Desoxirribonucleico, que carrega informação genética.",
            curiosidade: "Se esticássemos todo DNA de uma célula, teria 2 metros!"
        },
        {
            nivel: 2,
            tema: "Vírus vs Bactéria",
            pergunta: "Qual a principal diferença entre vírus e bactéria?",
            alternativas: ["Tamanho", "Vírus não é célula viva", "Cor", "Habitat"],
            correta: 1,
            explicacao: "Vírus não são células vivas, precisam de hospedeiro para se reproduzir.",
            curiosidade: "Bactérias são 100x maiores que vírus!"
        },
        {
            nivel: 3,
            tema: "Vacinas",
            pergunta: "Quem inventou a primeira vacina?",
            alternativas: ["Louis Pasteur", "Edward Jenner", "Alexander Fleming", "Marie Curie"],
            correta: 1,
            explicacao: "Edward Jenner criou a primeira vacina (varíola) em 1796.",
            curiosidade: "Salvou milhões de vidas e erradicou a varíola!"
        },
        {
            nivel: 2,
            tema: "Vitaminas",
            pergunta: "Vitamina C é encontrada principalmente em:",
            alternativas: ["Carnes", "Frutas cítricas", "Pães", "Laticínios"],
            correta: 1,
            explicacao: "Frutas cítricas (laranja, limão, acerola) são ricas em vitamina C.",
            curiosidade: "Previne escorbuto e fortalece imunidade!"
        },
        {
            nivel: 3,
            tema: "Metamorfose",
            pergunta: "Borboletas passam por quantos estágios de vida?",
            alternativas: ["2", "3", "4", "5"],
            correta: 2,
            explicacao: "4 estágios: ovo → larva (lagarta) → pupa (casulo) → adulto (borboleta).",
            curiosidade: "Metamorfose completa demora de semanas a meses!"
        },
        {
            nivel: 2,
            tema: "Ecossistema",
            pergunta: "O que é um ecossistema?",
            alternativas: ["Só plantas", "Só animais", "Seres vivos + ambiente", "Só o clima"],
            correta: 2,
            explicacao: "Ecossistema = seres vivos (bióticos) + ambiente físico (abióticos).",
            curiosidade: "Exemplos: floresta, deserto, oceano, lago..."
        },
        {
            nivel: 3,
            tema: "Biodiversidade",
            pergunta: "País com maior biodiversidade do mundo:",
            alternativas: ["EUA", "China", "Brasil", "Austrália"],
            correta: 2,
            explicacao: "Brasil tem 20% das espécies conhecidas do planeta!",
            curiosidade: "Amazônia sozinha tem 10% da biodiversidade mundial!"
        },
        {
            nivel: 2,
            tema: "Extinção",
            pergunta: "Dinossauros foram extintos há quantos anos?",
            alternativas: ["65 mil", "6,5 milhões", "65 milhões", "650 milhões"],
            correta: 2,
            explicacao: "Extinção em massa há 65 milhões de anos (fim do Cretáceo).",
            curiosidade: "Provavelmente causada por impacto de asteroide!"
        },
        {
            nivel: 3,
            tema: "Evolução",
            pergunta: "Quem propôs a teoria da evolução?",
            alternativas: ["Albert Einstein", "Charles Darwin", "Isaac Newton", "Galileu"],
            correta: 1,
            explicacao: "Charles Darwin publicou 'A Origem das Espécies' em 1859.",
            curiosidade: "Viajou no navio HMS Beagle por 5 anos!"
        },
        {
            nivel: 2,
            tema: "Magnetismo",
            pergunta: "Polos magnéticos iguais:",
            alternativas: ["Se atraem", "Se repelem", "Não interagem", "Explodem"],
            correta: 1,
            explicacao: "Polos iguais (N-N ou S-S) se repelem, diferentes (N-S) se atraem.",
            curiosidade: "Terra funciona como um grande ímã!"
        },
        {
            nivel: 3,
            tema: "Gravidade",
            pergunta: "Quem descobriu a lei da gravitação universal?",
            alternativas: ["Galileu", "Newton", "Einstein", "Kepler"],
            correta: 1,
            explicacao: "Isaac Newton formulou a lei da gravidade (1687).",
            curiosidade: "Conta a lenda que uma maçã caindo o inspirou!"
        },
        {
            nivel: 2,
            tema: "Velocidade da Luz",
            pergunta: "Velocidade da luz no vácuo:",
            alternativas: ["300 km/s", "3.000 km/s", "30.000 km/s", "300.000 km/s"],
            correta: 3,
            explicacao: "Luz viaja a aproximadamente 300.000 km/s (299.792.458 m/s).",
            curiosidade: "É a maior velocidade possível no universo!"
        },
        {
            nivel: 3,
            tema: "Átomos",
            pergunta: "Partículas com carga negativa no átomo:",
            alternativas: ["Prótons", "Nêutrons", "Elétrons", "Fótons"],
            correta: 2,
            explicacao: "Elétrons têm carga negativa, prótons positiva, nêutrons sem carga.",
            curiosidade: "Núcleo concentra 99,9% da massa do átomo!"
        },
        {
            nivel: 2,
            tema: "Estados da Matéria",
            pergunta: "Quantos estados físicos principais a matéria tem?",
            alternativas: ["2", "3", "4", "5"],
            correta: 1,
            explicacao: "3 estados principais: sólido, líquido e gasoso.",
            curiosidade: "Existe também o plasma (4º estado) no Sol e raios!"
        },
        {
            nivel: 3,
            tema: "Tabela Periódica",
            pergunta: "Elemento químico mais abundante no universo:",
            alternativas: ["Oxigênio", "Carbono", "Hidrogênio", "Nitrogênio"],
            correta: 2,
            explicacao: "Hidrogênio (H) representa 75% da massa do universo.",
            curiosidade: "É o elemento mais simples: apenas 1 próton!"
        },
        {
            nivel: 2,
            tema: "Água - Estados",
            pergunta: "A 0°C, água pura:",
            alternativas: ["Só congela", "Só ferve", "Congela e pode ser líquida", "Evapora"],
            correta: 2,
            explicacao: "A 0°C (ponto de fusão), água pode estar sólida (gelo) ou líquida.",
            curiosidade: "Ponto de ebulição: 100°C ao nível do mar!"
        },
        {
            nivel: 3,
            tema: "Ciclo da Água",
            pergunta: "Processo de água líquida virar vapor:",
            alternativas: ["Condensação", "Precipitação", "Evaporação", "Solidificação"],
            correta: 2,
            explicacao: "Evaporação: líquido → vapor. Condensação é o inverso.",
            curiosidade: "Sol aquece água dos oceanos, rios e lagos!"
        },
        {
            nivel: 2,
            tema: "Energia Renovável",
            pergunta: "Qual NÃO é energia renovável?",
            alternativas: ["Solar", "Eólica", "Petróleo", "Hidrelétrica"],
            correta: 2,
            explicacao: "Petróleo é combustível fóssil (não renovável).",
            curiosidade: "Renováveis: solar, eólica, hidrelétrica, biomassa..."
        },
        {
            nivel: 3,
            tema: "Efeito Estufa",
            pergunta: "Principal gás do efeito estufa:",
            alternativas: ["Oxigênio", "Nitrogênio", "Gás Carbônico (CO₂)", "Hidrogênio"],
            correta: 2,
            explicacao: "CO₂ (gás carbônico) é o principal gás de efeito estufa.",
            curiosidade: "Queima de combustíveis fósseis libera muito CO₂!"
        },
        {
            nivel: 2,
            tema: "Camada de Ozônio",
            pergunta: "Camada de ozônio protege contra:",
            alternativas: ["Chuva", "Vento", "Radiação UV do Sol", "Meteoros"],
            correta: 2,
            explicacao: "Ozônio (O₃) filtra radiação ultravioleta prejudicial do Sol.",
            curiosidade: "Fica na estratosfera, entre 15-35 km de altitude!"
        },
        {
            nivel: 3,
            tema: "Astronomia",
            pergunta: "Estrela mais próxima da Terra (além do Sol):",
            alternativas: ["Sírio", "Proxima Centauri", "Betelgeuse", "Polaris"],
            correta: 1,
            explicacao: "Proxima Centauri está a 4,2 anos-luz de distância.",
            curiosidade: "Luz dela demora 4,2 anos para chegar aqui!"
        },
        {
            nivel: 2,
            tema: "Via Láctea",
            pergunta: "Nossa galáxia chama-se:",
            alternativas: ["Andrômeda", "Via Láctea", "Triângulo", "Sombrero"],
            correta: 1,
            explicacao: "Via Láctea tem cerca de 200-400 bilhões de estrelas!",
            curiosidade: "Tem formato de espiral com 100 mil anos-luz de diâmetro!"
        },
        {
            nivel: 3,
            tema: "Buraco Negro",
            pergunta: "Buraco negro é:",
            alternativas: ["Estrela morta colapsada", "Planeta escuro", "Asteroide", "Cometa"],
            correta: 0,
            explicacao: "Buraco negro: estrela massiva que colapsou, gravidade extrema.",
            curiosidade: "Nem a luz consegue escapar dele!"
        },
        {
            nivel: 2,
            tema: "Cometas",
            pergunta: "Do que é feito um cometa?",
            alternativas: ["Metal", "Gelo e poeira", "Gás", "Pedra pura"],
            correta: 1,
            explicacao: "Cometas são 'bolas de neve sujas': gelo, poeira e rochas.",
            curiosidade: "Cauda aparece quando se aproximam do Sol!"
        },
        {
            nivel: 3,
            tema: "Eclipses",
            pergunta: "Eclipse solar ocorre quando:",
            alternativas: ["Terra entre Sol e Lua", "Lua entre Sol e Terra", "Sol entre Terra e Lua", "Nuvens cobrem Sol"],
            correta: 1,
            explicacao: "Eclipse solar: Lua bloqueia luz do Sol para a Terra.",
            curiosidade: "Eclipse total pode durar até 7 minutos!"
        },
        {
            nivel: 2,
            tema: "Tecnologia - Computador",
            pergunta: "Cérebro do computador é:",
            alternativas: ["Monitor", "Teclado", "Processador (CPU)", "Mouse"],
            correta: 2,
            explicacao: "CPU (Processador) executa cálculos e comandos do computador.",
            curiosidade: "Processadores modernos têm bilhões de transistores!"
        },
        {
            nivel: 3,
            tema: "Internet",
            pergunta: "Em que década a internet foi criada?",
            alternativas: ["1950", "1960", "1980", "1990"],
            correta: 1,
            explicacao: "ARPANET (precursora da internet) foi criada em 1969.",
            curiosidade: "Primeiro e-mail foi enviado em 1971!"
        },
        {
            nivel: 2,
            tema: "Robótica",
            pergunta: "Robôs são controlados por:",
            alternativas: ["Mágica", "Programação", "Controle mental", "Sorte"],
            correta: 1,
            explicacao: "Robôs seguem programas (algoritmos) criados por humanos.",
            curiosidade: "Primeiro robô industrial foi criado em 1961!"
        }
    ]
};

// Exportar para uso no jogo
if (typeof module !== 'undefined' && module.exports) {
    module.exports = questoesEducacionais;
}