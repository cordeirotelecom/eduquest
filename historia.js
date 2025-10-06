// Conteúdo específico de História
const historiaContent = {
    colonia: {
        title: "Brasil Colônia",
        lessons: [
            {
                id: 1,
                title: "Descobrimento do Brasil - 1500",
                content: `
                    <h3>A Chegada dos Portugueses</h3>
                    <p>Em 22 de abril de 1500, a frota comandada por <strong>Pedro Álvares Cabral</strong> chegou ao que hoje conhecemos como Brasil.</p>
                    
                    <div class="history-highlight">
                        <h4>📜 Contexto Histórico</h4>
                        <p>Portugal estava em plena expansão marítima, buscando rotas comerciais para as Índias. A chegada ao Brasil foi parte dessa expansão.</p>
                    </div>
                    
                    <h4>Os Primeiros Contatos:</h4>
                    <ul>
                        <li><strong>Indígenas:</strong> Cerca de 5 milhões de nativos habitavam o território</li>
                        <li><strong>Carta de Pero Vaz de Caminha:</strong> Primeiro documento sobre o Brasil</li>
                        <li><strong>Pau-Brasil:</strong> Primeira riqueza explorada pelos portugueses</li>
                        <li><strong>Escambo:</strong> Sistema de troca com os indígenas</li>
                    </ul>
                    
                    <div class="timeline-box">
                        <h4>⏰ Linha do Tempo Inicial:</h4>
                        <p><strong>1500:</strong> Descobrimento</p>
                        <p><strong>1530:</strong> Início da colonização efetiva</p>
                        <p><strong>1532:</strong> Fundação de São Vicente (primeira vila)</p>
                        <p><strong>1549:</strong> Chegada de Tomé de Sousa (primeiro governador-geral)</p>
                    </div>
                    
                    <div class="curiosity-box">
                        <h4>🔍 Curiosidade:</h4>
                        <p>O Brasil inicialmente foi chamado de "Ilha de Vera Cruz" e depois "Terra de Santa Cruz" antes de receber o nome Brasil, devido ao pau-brasil.</p>
                    </div>
                `,
                quiz: {
                    question: "Quem comandou a frota que chegou ao Brasil em 1500?",
                    options: ["Vasco da Gama", "Pedro Álvares Cabral", "Cristóvão Colombo", "Fernão de Magalhães"],
                    correct: 1,
                    explanation: "Pedro Álvares Cabral comandou a expedição portuguesa que chegou ao Brasil em 22 de abril de 1500."
                }
            },
            {
                id: 2,
                title: "Capitanias Hereditárias",
                content: `
                    <h3>Sistema de Capitanias Hereditárias</h3>
                    <p>Em 1534, o rei Dom João III dividiu o Brasil em <strong>15 faixas de terra</strong> chamadas Capitanias Hereditárias.</p>
                    
                    <div class="system-explanation">
                        <h4>Como Funcionava:</h4>
                        <ul>
                            <li><strong>Donatários:</strong> Nobres portugueses que recebiam as terras</li>
                            <li><strong>Direitos:</strong> Explorar recursos, fundar vilas, cobrar impostos</li>
                            <li><strong>Deveres:</strong> Colonizar, defender e desenvolver a região</li>
                            <li><strong>Hereditário:</strong> Passava de pai para filho</li>
                        </ul>
                    </div>
                    
                    <div class="success-failure">
                        <div class="success">
                            <h5>✅ Capitanias que prosperaram:</h5>
                            <p>• Pernambuco (açúcar)</p>
                            <p>• São Vicente (localização estratégica)</p>
                        </div>
                        <div class="failure">
                            <h5>❌ Motivos do fracasso geral:</h5>
                            <p>• Falta de recursos</p>
                            <p>• Ataques indígenas</p>
                            <p>• Distância de Portugal</p>
                        </div>
                    </div>
                `,
                quiz: {
                    question: "Quantas Capitanias Hereditárias foram criadas inicialmente?",
                    options: ["10", "12", "15", "20"],
                    correct: 2,
                    explanation: "Foram criadas 15 Capitanias Hereditárias em 1534, distribuídas entre donatários portugueses."
                }
            }
        ]
    },
    imperio: {
        title: "Brasil Império",
        lessons: [
            {
                id: 1,
                title: "Independência do Brasil",
                content: `
                    <h3>O Grito do Ipiranga - 7 de Setembro de 1822</h3>
                    <p>Dom Pedro I proclamou a independência do Brasil às margens do riacho Ipiranga, em São Paulo.</p>
                    
                    <div class="independence-context">
                        <h4>Contexto Histórico:</h4>
                        <ul>
                            <li><strong>1808:</strong> Família Real portuguesa chega ao Brasil</li>
                            <li><strong>1821:</strong> Dom João VI retorna a Portugal</li>
                            <li><strong>1822:</strong> Cortes portuguesas exigem retorno de Dom Pedro</li>
                            <li><strong>Dia do Fico:</strong> "Se é para o bem de todos, estou pronto!"</li>
                        </ul>
                    </div>
                    
                    <div class="important-figures">
                        <h4>Personagens Importantes:</h4>
                        <div class="figure">
                            <h5>👑 Dom Pedro I</h5>
                            <p>Príncipe regente que se tornou imperador</p>
                        </div>
                        <div class="figure">
                            <h5>🎭 José Bonifácio</h5>
                            <p>Patriarca da Independência, conselheiro de Dom Pedro</p>
                        </div>
                        <div class="figure">
                            <h5>👸 Dona Leopoldina</h5>
                            <p>Imperatriz, influente no processo de independência</p>
                        </div>
                    </div>
                    
                    <div class="consequences">
                        <h4>Consequências da Independência:</h4>
                        <p>• Brasil se tornou um Império (1822-1889)</p>
                        <p>• Manutenção da escravidão</p>
                        <p>• Reconhecimento internacional gradual</p>
                        <p>• Primeira Constituição brasileira (1824)</p>
                    </div>
                `,
                quiz: {
                    question: "Em que data foi proclamada a Independência do Brasil?",
                    options: ["7 de setembro de 1822", "21 de abril de 1792", "15 de novembro de 1889", "1º de janeiro de 1822"],
                    correct: 0,
                    explanation: "A independência foi proclamada em 7 de setembro de 1822, às margens do Rio Ipiranga."
                }
            }
        ]
    },
    republica: {
        title: "Brasil República",
        lessons: [
            {
                id: 1,
                title: "Proclamação da República",
                content: `
                    <h3>15 de Novembro de 1889</h3>
                    <p>O <strong>Marechal Deodoro da Fonseca</strong> proclamou a República, encerrando o período imperial.</p>
                    
                    <div class="republic-causes">
                        <h4>Causas da Proclamação:</h4>
                        <ul>
                            <li><strong>Questão Militar:</strong> Conflitos entre exército e império</li>
                            <li><strong>Questão Religiosa:</strong> Igreja vs. Estado</li>
                            <li><strong>Abolição da Escravatura (1888):</strong> Perda de apoio dos fazendeiros</li>
                            <li><strong>Influência Republicana:</strong> Ideias liberais e positivistas</li>
                        </ul>
                    </div>
                    
                    <div class="republic-periods">
                        <h4>Fases da República:</h4>
                        <div class="period">
                            <h5>República da Espada (1889-1894)</h5>
                            <p>Governos militares de Deodoro e Floriano</p>
                        </div>
                        <div class="period">
                            <h5>República Oligárquica (1894-1930)</h5>
                            <p>Café com Leite - alternância SP e MG</p>
                        </div>
                        <div class="period">
                            <h5>Era Vargas (1930-1945)</h5>
                            <p>Getúlio Vargas - modernização e trabalhismo</p>
                        </div>
                    </div>
                `,
                quiz: {
                    question: "Quem proclamou a República no Brasil?",
                    options: ["Dom Pedro II", "Marechal Deodoro da Fonseca", "Getúlio Vargas", "Floriano Peixoto"],
                    correct: 1,
                    explanation: "Marechal Deodoro da Fonseca proclamou a República em 15 de novembro de 1889."
                }
            }
        ]
    },
    mundial: {
        title: "História Mundial",
        lessons: [
            {
                id: 1,
                title: "Grandes Civilizações Antigas",
                content: `
                    <h3>Civilizações que Moldaram o Mundo</h3>
                    
                    <div class="civilization">
                        <h4>🏛️ Egito Antigo (3150 a.C. - 30 a.C.)</h4>
                        <p><strong>Localização:</strong> Vale do Rio Nilo, África</p>
                        <p><strong>Conquistas:</strong></p>
                        <ul>
                            <li>Pirâmides e arquitetura monumental</li>
                            <li>Sistema de escrita hieroglífica</li>
                            <li>Avanços em medicina e matemática</li>
                            <li>Mumificação e crença na vida após a morte</li>
                        </ul>
                    </div>
                    
                    <div class="civilization">
                        <h4>🏺 Grécia Antiga (800 a.C. - 146 a.C.)</h4>
                        <p><strong>Legado:</strong></p>
                        <ul>
                            <li>Democracia (Atenas)</li>
                            <li>Filosofia (Sócrates, Platão, Aristóteles)</li>
                            <li>Teatro e artes</li>
                            <li>Jogos Olímpicos</li>
                        </ul>
                    </div>
                    
                    <div class="civilization">
                        <h4>🏟️ Império Romano (27 a.C. - 476 d.C.)</h4>
                        <p><strong>Contribuições:</strong></p>
                        <ul>
                            <li>Sistema jurídico (base do direito ocidental)</li>
                            <li>Engenharia (aquedutos, estradas)</li>
                            <li>Latim (origem das línguas românicas)</li>
                            <li>Expansão do cristianismo</li>
                        </ul>
                    </div>
                `,
                quiz: {
                    question: "Qual civilização antiga é considerada o berço da democracia?",
                    options: ["Egito", "Roma", "Grécia", "Mesopotâmia"],
                    correct: 2,
                    explanation: "A Grécia Antiga, especialmente Atenas, é considerada o berço da democracia."
                }
            }
        ]
    },
    cultura: {
        title: "Cultura e Sociedade Brasileira",
        lessons: [
            {
                id: 1,
                title: "Formação do Povo Brasileiro",
                content: `
                    <h3>Miscigenação Cultural</h3>
                    <p>O Brasil é resultado da mistura de três principais grupos étnicos:</p>
                    
                    <div class="ethnic-groups">
                        <div class="group">
                            <h4>🌿 Indígenas</h4>
                            <p><strong>Contribuições:</strong></p>
                            <ul>
                                <li>Conhecimento da floresta e plantas medicinais</li>
                                <li>Palavras: abacaxi, mandioca, pipoca, tatu</li>
                                <li>Técnicas de pesca e caça</li>
                                <li>Hábitos alimentares (farinha, tapioca)</li>
                            </ul>
                        </div>
                        
                        <div class="group">
                            <h4>🇵🇹 Portugueses</h4>
                            <p><strong>Contribuições:</strong></p>
                            <ul>
                                <li>Língua portuguesa</li>
                                <li>Religião católica</li>
                                <li>Organização política e jurídica</li>
                                <li>Arquitetura colonial</li>
                            </ul>
                        </div>
                        
                        <div class="group">
                            <h4>🌍 Africanos</h4>
                            <p><strong>Contribuições:</strong></p>
                            <ul>
                                <li>Músicas e danças (samba, capoeira)</li>
                                <li>Culinária (feijoada, acarajé, vatapá)</li>
                                <li>Religiões de matriz africana (Candomblé, Umbanda)</li>
                                <li>Palavras: moleque, caçula, quitanda</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="cultural-synthesis">
                        <h4>🎨 Síntese Cultural Brasileira</h4>
                        <p>A cultura brasileira é única no mundo pela forma como integrou elementos dos três povos formadores, criando expressões culturais originais como o Carnaval, a música popular brasileira e a culinária diversificada.</p>
                    </div>
                `,
                quiz: {
                    question: "Quais foram os três principais grupos étnicos que formaram o povo brasileiro?",
                    options: [
                        "Espanhóis, indígenas e asiáticos",
                        "Portugueses, africanos e indígenas",
                        "Franceses, italianos e alemães",
                        "Ingleses, africanos e chineses"
                    ],
                    correct: 1,
                    explanation: "O povo brasileiro foi formado principalmente pela miscigenação de portugueses, africanos e indígenas."
                }
            }
        ]
    },
    personagens: {
        title: "Grandes Personagens da História",
        lessons: [
            {
                id: 1,
                title: "Heróis e Revolucionários Brasileiros",
                content: `
                    <h3>Figuras que Marcaram o Brasil</h3>
                    
                    <div class="hero-card">
                        <h4>⚔️ Tiradentes (1746-1792)</h4>
                        <p><strong>Nome Real:</strong> Joaquim José da Silva Xavier</p>
                        <p><strong>Feito:</strong> Líder da Inconfidência Mineira, primeiro movimento de independência</p>
                        <p><strong>Legado:</strong> Mártir da independência brasileira, símbolo de luta por liberdade</p>
                    </div>
                    
                    <div class="hero-card">
                        <h4>👸🏿 Zumbi dos Palmares (1655-1695)</h4>
                        <p><strong>Feito:</strong> Líder do Quilombo dos Palmares, maior símbolo da resistência negra</p>
                        <p><strong>Legado:</strong> Dia da Consciência Negra (20 de novembro)</p>
                    </div>
                    
                    <div class="hero-card">
                        <h4>📚 Princesa Isabel (1846-1921)</h4>
                        <p><strong>Feito:</strong> Assinou a Lei Áurea em 13 de maio de 1888</p>
                        <p><strong>Legado:</strong> Abolição da escravatura no Brasil</p>
                    </div>
                    
                    <div class="hero-card">
                        <h4>✊ Chico Mendes (1944-1988)</h4>
                        <p><strong>Feito:</strong> Líder ambientalista, defensor da Amazônia</p>
                        <p><strong>Legado:</strong> Símbolo da luta ambiental mundial</p>
                    </div>
                `,
                quiz: {
                    question: "Quem assinou a Lei Áurea, abolindo a escravatura no Brasil?",
                    options: ["Dom Pedro II", "Princesa Isabel", "Deodoro da Fonseca", "Getúlio Vargas"],
                    correct: 1,
                    explanation: "A Princesa Isabel assinou a Lei Áurea em 13 de maio de 1888, abolindo a escravatura no Brasil."
                }
            }
        ]
    }
};

// Eventos da Timeline
const timelineEvents = {
    descobrimento: {
        title: "Descobrimento do Brasil - 1500",
        content: `
            <h3>A Chegada de Pedro Álvares Cabral</h3>
            <p>Em 22 de abril de 1500, treze caravelas portuguesas aportaram no que hoje é Porto Seguro, Bahia.</p>
            <div class="event-details">
                <p><strong>Comandante:</strong> Pedro Álvares Cabral</p>
                <p><strong>Objetivo Original:</strong> Chegar às Índias</p>
                <p><strong>Documento:</strong> Carta de Pero Vaz de Caminha</p>
                <p><strong>Primeiro nome:</strong> Ilha de Vera Cruz</p>
            </div>
            <img src="https://via.placeholder.com/400x250/f39c12/ffffff?text=Descobrimento+1500" alt="Descobrimento" style="width:100%; border-radius:10px; margin:20px 0;">
        `
    },
    independencia: {
        title: "Independência do Brasil - 1822",
        content: `
            <h3>O Grito do Ipiranga</h3>
            <p>Dom Pedro I proclamou "Independência ou Morte!" em 7 de setembro de 1822.</p>
            <div class="event-details">
                <p><strong>Local:</strong> Às margens do Rio Ipiranga, São Paulo</p>
                <p><strong>Imperador:</strong> Dom Pedro I</p>
                <p><strong>Contexto:</strong> Pressão das Cortes Portuguesas para seu retorno</p>
                <p><strong>Resultado:</strong> Brasil se torna Império independente</p>
            </div>
        `
    },
    republica: {
        title: "Proclamação da República - 1889",
        content: `
            <h3>Fim do Império</h3>
            <p>Em 15 de novembro de 1889, o Marechal Deodoro da Fonseca proclamou a República.</p>
            <div class="event-details">
                <p><strong>Último Imperador:</strong> Dom Pedro II</p>
                <p><strong>Primeiro Presidente:</strong> Marechal Deodoro da Fonseca</p>
                <p><strong>Causa:</strong> Crise militar, religiosa e abolição da escravidão</p>
                <p><strong>Mudança:</strong> De Monarquia para República</p>
            </div>
        `
    },
    vargas: {
        title: "Era Vargas - 1930-1945",
        content: `
            <h3>Getúlio Vargas e a Modernização</h3>
            <p>Getúlio Vargas governou o Brasil por 15 anos, transformando o país.</p>
            <div class="event-details">
                <p><strong>Início:</strong> Revolução de 1930</p>
                <p><strong>Estado Novo:</strong> 1937-1945 (período ditatorial)</p>
                <p><strong>Avanços:</strong> CLT, industrialização, voto feminino</p>
                <p><strong>Legado:</strong> Modernização trabalhista e industrial</p>
            </div>
        `
    },
    constituicao: {
        title: "Constituição de 1988",
        content: `
            <h3>A Constituição Cidadã</h3>
            <p>Promulgada em 5 de outubro de 1988, marco da redemocratização brasileira.</p>
            <div class="event-details">
                <p><strong>Contexto:</strong> Fim da Ditadura Militar (1964-1985)</p>
                <p><strong>Características:</strong> Amplos direitos sociais e individuais</p>
                <p><strong>Avanços:</strong> Voto aos 16 anos, direitos trabalhistas, SUS</p>
                <p><strong>Importância:</strong> Base da democracia brasileira atual</p>
            </div>
        `
    }
};

// Jogo: Adivinha o Ano
let yearGame = {
    score: 0,
    correct: 0,
    level: 'easy',
    currentQuestion: null,
    questions: [
        { event: "Descobrimento do Brasil", year: 1500, options: [1492, 1500, 1510, 1520] },
        { event: "Independência do Brasil", year: 1822, options: [1808, 1822, 1830, 1840] },
        { event: "Abolição da Escravidão", year: 1888, options: [1870, 1880, 1888, 1895] },
        { event: "Proclamação da República", year: 1889, options: [1889, 1891, 1899, 1900] },
        { event: "Revolução de 1930", year: 1930, options: [1920, 1925, 1930, 1935] },
        { event: "Fim da Ditadura Militar", year: 1985, options: [1980, 1985, 1988, 1990] },
        { event: "Constituição Cidadã", year: 1988, options: [1985, 1988, 1990, 1992] }
    ]
};

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    updateUserInfo();
    setupTimelineModal();
});

function updateUserInfo() {
    const userData = JSON.parse(localStorage.getItem('eduGameUserData') || '{}');
    if (userData.totalPoints) {
        document.getElementById('total-score').textContent = userData.totalPoints;
    }
    if (userData.level) {
        document.getElementById('user-level').textContent = `Nível ${userData.level}`;
    }
}

function setupTimelineModal() {
    const modal = document.getElementById('timeline-modal');
    const span = modal.querySelector('.close');
    
    span.onclick = function() {
        modal.style.display = 'none';
    };
    
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}

function showTimelineEvent(eventId) {
    const modal = document.getElementById('timeline-modal');
    const content = document.getElementById('timeline-event-content');
    const event = timelineEvents[eventId];
    
    if (event) {
        content.innerHTML = `
            <h2>${event.title}</h2>
            ${event.content}
            <div style="text-align: center; margin-top: 20px;">
                <button class="quiz-button" onclick="document.getElementById('timeline-modal').style.display='none'">
                    Fechar
                </button>
            </div>
        `;
        modal.style.display = 'block';
        
        // Adiciona pontos por explorar a timeline
        if (typeof gameSystem !== 'undefined') {
            gameSystem.addPoints('historia', 10);
        }
    }
}

// Funções das Lições
function startHistoryLesson(category) {
    const modal = document.getElementById('lesson-modal');
    const content = document.getElementById('lesson-content');
    const lessons = historiaContent[category];
    
    if (!lessons) return;
    
    content.innerHTML = `
        <h2>${lessons.title}</h2>
        <div class="lessons-list">
            ${lessons.lessons.map(lesson => `
                <div class="lesson-item" onclick="openHistoryLesson('${category}', ${lesson.id})">
                    <h3>${lesson.title}</h3>
                    <p>Clique para estudar esta lição</p>
                    <div class="lesson-points">
                        <i class="fas fa-star"></i> 50 pontos
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    modal.style.display = 'block';
    
    modal.querySelector('.close').onclick = function() {
        modal.style.display = 'none';
    };
}

function openHistoryLesson(category, lessonId) {
    const lesson = historiaContent[category].lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    const content = document.getElementById('lesson-content');
    content.innerHTML = `
        <div class="lesson-header">
            <button class="back-button" onclick="startHistoryLesson('${category}')">
                <i class="fas fa-arrow-left"></i> Voltar
            </button>
            <h2>${lesson.title}</h2>
        </div>
        <div class="lesson-body">
            ${lesson.content}
            <div class="lesson-actions">
                <button class="quiz-button" onclick="startHistoryQuiz('${category}', ${lessonId})">
                    <i class="fas fa-question-circle"></i> Fazer Quiz
                </button>
            </div>
        </div>
    `;
}

function startHistoryQuiz(category, lessonId) {
    const lesson = historiaContent[category].lessons.find(l => l.id === lessonId);
    if (!lesson || !lesson.quiz) return;
    
    const content = document.getElementById('lesson-content');
    content.innerHTML = `
        <div class="lesson-header">
            <button class="back-button" onclick="openHistoryLesson('${category}', ${lessonId})">
                <i class="fas fa-arrow-left"></i> Voltar
            </button>
            <h2>Quiz - ${lesson.title}</h2>
        </div>
        <div class="quiz-container">
            <div class="question">
                <h4>${lesson.quiz.question}</h4>
                <ul class="options">
                    ${lesson.quiz.options.map((option, index) => `
                        <li onclick="selectHistoryOption(this, ${index})" data-index="${index}">
                            ${option}
                        </li>
                    `).join('')}
                </ul>
            </div>
            <button class="quiz-button" onclick="submitHistoryQuiz('${category}', ${lessonId})">
                <i class="fas fa-check"></i> Enviar Resposta
            </button>
        </div>
    `;
}

function selectHistoryOption(element, index) {
    element.parentElement.querySelectorAll('li').forEach(li => li.classList.remove('selected'));
    element.classList.add('selected');
    element.parentElement.dataset.selected = index;
}

function submitHistoryQuiz(category, lessonId) {
    const lesson = historiaContent[category].lessons.find(l => l.id === lessonId);
    const selectedElement = document.querySelector('.options');
    const selected = parseInt(selectedElement.dataset.selected);
    
    if (selected === undefined) {
        alert('Por favor, selecione uma resposta!');
        return;
    }
    
    const isCorrect = selected === lesson.quiz.correct;
    const points = isCorrect ? 50 : 10;
    
    if (typeof gameSystem !== 'undefined') {
        gameSystem.addPoints('historia', points);
        if (isCorrect) {
            gameSystem.unlockBadge('historia-iniciante');
        }
    }
    
    const userData = JSON.parse(localStorage.getItem('eduGameUserData') || '{}');
    userData.totalPoints = (userData.totalPoints || 0) + points;
    userData.subjectPoints = userData.subjectPoints || {};
    userData.subjectPoints.historia = (userData.subjectPoints.historia || 0) + points;
    localStorage.setItem('eduGameUserData', JSON.stringify(userData));
    
    updateUserInfo();
    
    const content = document.getElementById('lesson-content');
    content.innerHTML = `
        <div class="quiz-result ${isCorrect ? 'correct' : 'incorrect'}">
            <div class="result-icon">${isCorrect ? '🎉' : '❌'}</div>
            <h2>${isCorrect ? 'Correto!' : 'Incorreto'}</h2>
            <p>${isCorrect ? 'Excelente conhecimento histórico!' : 'Continue estudando nossa história!'}</p>
            ${lesson.quiz.explanation ? `<div class="explanation"><strong>Explicação:</strong> ${lesson.quiz.explanation}</div>` : ''}
            <div class="points-earned">
                <i class="fas fa-star"></i>
                <span>+${points} pontos</span>
            </div>
            <div class="result-actions">
                <button class="quiz-button" onclick="openHistoryLesson('${category}', ${lessonId})">
                    <i class="fas fa-book"></i> Rever Lição
                </button>
                <button class="quiz-button" onclick="startHistoryLesson('${category}')">
                    <i class="fas fa-list"></i> Outras Lições
                </button>
            </div>
        </div>
    `;
}

// Jogo do Ano
function startYearGame() {
    const question = yearGame.questions[Math.floor(Math.random() * yearGame.questions.length)];
    yearGame.currentQuestion = question;
    
    document.getElementById('history-question').textContent = `Em que ano aconteceu: ${question.event}?`;
    
    const optionsContainer = document.getElementById('year-options');
    optionsContainer.innerHTML = question.options.map(year => `
        <button class="year-option" onclick="checkYearAnswer(${year})">${year}</button>
    `).join('');
}

function checkYearAnswer(selectedYear) {
    const correctYear = yearGame.currentQuestion.year;
    const isCorrect = selectedYear === correctYear;
    
    if (isCorrect) {
        yearGame.correct++;
        yearGame.score += 20;
        document.getElementById('history-question').innerHTML = `✅ Correto! Foi em ${correctYear}`;
        
        if (typeof gameSystem !== 'undefined') {
            gameSystem.addPoints('historia', 20);
        }
    } else {
        document.getElementById('history-question').innerHTML = `❌ Incorreto. Foi em ${correctYear}, não ${selectedYear}`;
    }
    
    updateYearGameStats();
    
    setTimeout(() => {
        startYearGame();
    }, 2000);
}

function updateYearGameStats() {
    document.getElementById('history-game-score').textContent = yearGame.score;
    document.getElementById('history-game-correct').textContent = yearGame.correct;
}

function startDailyQuiz() {
    alert('Quiz diário em desenvolvimento! Continue explorando as lições disponíveis. 🎓');
}

// Estilos específicos de História
const historyStyles = document.createElement('style');
historyStyles.textContent = `
    .timeline-section {
        background: white;
        border-radius: 20px;
        padding: 30px;
        margin-bottom: 40px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }
    
    .timeline {
        position: relative;
        padding: 20px 0;
    }
    
    .timeline::before {
        content: '';
        position: absolute;
        left: 50%;
        top: 0;
        bottom: 0;
        width: 4px;
        background: linear-gradient(180deg, #f39c12, #e67e22);
    }
    
    .timeline-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 30px 0;
        cursor: pointer;
        transition: transform 0.3s ease;
    }
    
    .timeline-item:hover {
        transform: scale(1.05);
    }
    
    .timeline-item:nth-child(odd) {
        flex-direction: row-reverse;
    }
    
    .timeline-year {
        background: linear-gradient(45deg, #f39c12, #e67e22);
        color: white;
        width: 100px;
        height: 100px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        font-weight: bold;
        box-shadow: 0 5px 15px rgba(243, 156, 18, 0.4);
        z-index: 1;
    }
    
    .timeline-content {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 15px;
        width: 40%;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    
    .daily-history-quiz {
        background: white;
        border-radius: 20px;
        padding: 30px;
        margin: 40px 0;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }
    
    .daily-fact {
        display: flex;
        gap: 30px;
        align-items: center;
    }
    
    .fact-content {
        flex: 1;
    }
    
    .fact-date {
        background: linear-gradient(45deg, #f39c12, #e67e22);
        color: white;
        display: inline-block;
        padding: 8px 15px;
        border-radius: 20px;
        font-weight: bold;
        margin-bottom: 10px;
    }
    
    .fact-image {
        font-size: 5rem;
        color: #f39c12;
        opacity: 0.3;
    }
    
    .daily-quiz-btn {
        background: linear-gradient(45deg, #f39c12, #e67e22);
        color: white;
        border: none;
        padding: 12px 25px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: bold;
        margin-top: 15px;
    }
    
    .history-game {
        background: white;
        border-radius: 20px;
        padding: 30px;
        margin-top: 40px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }
    
    .year-guessing-game {
        max-width: 600px;
        margin: 0 auto;
    }
    
    .history-question {
        font-size: 1.5rem;
        font-weight: bold;
        text-align: center;
        padding: 30px;
        background: #f8f9fa;
        border-radius: 15px;
        margin: 20px 0;
        min-height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .year-options {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
        margin: 20px 0;
    }
    
    .year-option {
        padding: 20px;
        font-size: 1.3rem;
        font-weight: bold;
        background: linear-gradient(45deg, #f39c12, #e67e22);
        color: white;
        border: none;
        border-radius: 15px;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .year-option:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(243, 156, 18, 0.3);
    }
    
    .history-highlight {
        background: linear-gradient(135deg, #fff3cd, #ffeaa7);
        border-left: 4px solid #f39c12;
        padding: 20px;
        margin: 20px 0;
        border-radius: 0 10px 10px 0;
    }
    
    .timeline-box {
        background: #e8f4f8;
        padding: 20px;
        border-radius: 15px;
        margin: 20px 0;
    }
    
    .curiosity-box {
        background: #d1f2eb;
        border-left: 4px solid #27ae60;
        padding: 20px;
        margin: 20px 0;
        border-radius: 0 10px 10px 0;
    }
    
    .system-explanation, .independence-context {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 15px;
        margin: 20px 0;
    }
    
    .success-failure {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin: 20px 0;
    }
    
    .success, .failure {
        padding: 20px;
        border-radius: 15px;
    }
    
    .success {
        background: #d4edda;
        border-left: 4px solid #28a745;
    }
    
    .failure {
        background: #f8d7da;
        border-left: 4px solid #dc3545;
    }
    
    .important-figures, .republic-periods {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        margin: 20px 0;
    }
    
    .figure, .period {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 15px;
        text-align: center;
    }
    
    .civilization {
        background: white;
        border: 2px solid #f39c12;
        padding: 25px;
        border-radius: 15px;
        margin: 20px 0;
    }
    
    .ethnic-groups {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin: 20px 0;
    }
    
    .group {
        background: linear-gradient(135deg, #fff, #f8f9fa);
        padding: 25px;
        border-radius: 15px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    
    .hero-card {
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 25px;
        border-radius: 15px;
        margin: 20px 0;
    }
    
    .event-details {
        background: rgba(255, 255, 255, 0.1);
        padding: 15px;
        border-radius: 10px;
        margin-top: 15px;
    }
    
    @media (max-width: 768px) {
        .timeline::before {
            left: 30px;
        }
        
        .timeline-item {
            flex-direction: row !important;
            padding-left: 80px;
        }
        
        .timeline-year {
            width: 60px;
            height: 60px;
            font-size: 1rem;
            position: absolute;
            left: 0;
        }
        
        .timeline-content {
            width: 100%;
        }
        
        .daily-fact {
            flex-direction: column;
        }
        
        .fact-image {
            font-size: 3rem;
        }
        
        .year-options {
            grid-template-columns: 1fr;
        }
    }
`;

document.head.appendChild(historyStyles);