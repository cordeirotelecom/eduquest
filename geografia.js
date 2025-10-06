// Conteúdo específico de Geografia
const geografiaContent = {
    regioes: {
        title: "Regiões do Brasil",
        lessons: [
            {
                id: 1,
                title: "Região Norte",
                content: `
                    <h3>A Maior Região do Brasil</h3>
                    <p>A Região Norte é a maior região brasileira em extensão territorial (45% do território nacional).</p>
                    
                    <div class="region-details">
                        <h4>📍 Estados (7):</h4>
                        <div class="states-grid">
                            <span class="state-badge">Acre (AC)</span>
                            <span class="state-badge">Amapá (AP)</span>
                            <span class="state-badge">Amazonas (AM)</span>
                            <span class="state-badge">Pará (PA)</span>
                            <span class="state-badge">Rondônia (RO)</span>
                            <span class="state-badge">Roraima (RR)</span>
                            <span class="state-badge">Tocantins (TO)</span>
                        </div>
                    </div>
                    
                    <div class="characteristics">
                        <h4>Características:</h4>
                        <ul>
                            <li>🌳 <strong>Floresta Amazônica:</strong> Maior floresta tropical do mundo</li>
                            <li>🌊 <strong>Bacia Amazônica:</strong> Maior bacia hidrográfica do planeta</li>
                            <li>🌡️ <strong>Clima:</strong> Equatorial quente e úmido</li>
                            <li>👥 <strong>População:</strong> Menor densidade demográfica do Brasil</li>
                            <li>💼 <strong>Economia:</strong> Extrativismo, mineração e turismo ecológico</li>
                        </ul>
                    </div>
                    
                    <div class="curiosity-box">
                        <h4>🔍 Curiosidade:</h4>
                        <p>O estado do Amazonas é maior que muitos países europeus juntos! Ele tem 1,5 milhão de km², enquanto a França tem 550 mil km².</p>
                    </div>
                `,
                quiz: {
                    question: "Quantos estados compõem a Região Norte do Brasil?",
                    options: ["5", "7", "9", "11"],
                    correct: 1,
                    explanation: "A Região Norte é composta por 7 estados: Acre, Amapá, Amazonas, Pará, Rondônia, Roraima e Tocantins."
                }
            },
            {
                id: 2,
                title: "Região Nordeste",
                content: `
                    <h3>Berço da Colonização Brasileira</h3>
                    <p>O Nordeste foi a primeira região a ser colonizada pelos portugueses e guarda rica herança cultural.</p>
                    
                    <div class="region-details">
                        <h4>📍 Estados (9):</h4>
                        <div class="states-grid">
                            <span class="state-badge">Maranhão (MA)</span>
                            <span class="state-badge">Piauí (PI)</span>
                            <span class="state-badge">Ceará (CE)</span>
                            <span class="state-badge">Rio Grande do Norte (RN)</span>
                            <span class="state-badge">Paraíba (PB)</span>
                            <span class="state-badge">Pernambuco (PE)</span>
                            <span class="state-badge">Alagoas (AL)</span>
                            <span class="state-badge">Sergipe (SE)</span>
                            <span class="state-badge">Bahia (BA)</span>
                        </div>
                    </div>
                    
                    <div class="characteristics">
                        <h4>Características:</h4>
                        <ul>
                            <li>🏖️ <strong>Litoral:</strong> Belas praias e coqueirais</li>
                            <li>🌵 <strong>Sertão:</strong> Clima semiárido, vegetação de caatinga</li>
                            <li>🎭 <strong>Cultura:</strong> Forró, frevo, bumba-meu-boi</li>
                            <li>🍲 <strong>Culinária:</strong> Acarajé, vatapá, tapioca</li>
                            <li>🎨 <strong>Arte:</strong> Literatura de cordel, artesanato rico</li>
                        </ul>
                    </div>
                `,
                quiz: {
                    question: "Qual é a vegetação típica do sertão nordestino?",
                    options: ["Cerrado", "Caatinga", "Mata Atlântica", "Pampa"],
                    correct: 1,
                    explanation: "A Caatinga é a vegetação típica do sertão nordestino, adaptada ao clima semiárido."
                }
            }
        ]
    },
    fisica: {
        title: "Geografia Física",
        lessons: [
            {
                id: 1,
                title: "Relevo Brasileiro",
                content: `
                    <h3>Formas do Relevo</h3>
                    <p>O relevo é o conjunto de formas da superfície terrestre.</p>
                    
                    <div class="relief-types">
                        <div class="relief-item">
                            <h4>🏔️ Montanhas</h4>
                            <p>Elevações acima de 600m. Ex: Pico da Neblina (2.995m)</p>
                        </div>
                        <div class="relief-item">
                            <h4>⛰️ Planaltos</h4>
                            <p>Superfícies elevadas e planas. Ex: Planalto Central</p>
                        </div>
                        <div class="relief-item">
                            <h4>🏞️ Planícies</h4>
                            <p>Áreas baixas e planas. Ex: Planície Amazônica</p>
                        </div>
                        <div class="relief-item">
                            <h4>🗻 Depressões</h4>
                            <p>Áreas rebaixadas. Ex: Depressão do São Francisco</p>
                        </div>
                    </div>
                    
                    <div class="info-box">
                        <h4>🌎 Relevo do Brasil:</h4>
                        <p>O Brasil tem relevo predominantemente de planaltos e planícies. Não temos cadeias montanhosas altas como os Andes ou Himalaia.</p>
                    </div>
                `,
                quiz: {
                    question: "Qual é o ponto mais alto do Brasil?",
                    options: ["Pico da Bandeira", "Pico da Neblina", "Pico Paraná", "Pedra da Mina"],
                    correct: 1,
                    explanation: "O Pico da Neblina, com 2.995 metros, é o ponto mais alto do Brasil, localizado no Amazonas."
                }
            }
        ]
    },
    mundo: {
        title: "Geografia Mundial",
        lessons: [
            {
                id: 1,
                title: "Continentes e Oceanos",
                content: `
                    <h3>Divisão do Planeta Terra</h3>
                    
                    <div class="continents">
                        <h4>🌍 Continentes (6):</h4>
                        <div class="continent-grid">
                            <div class="continent-card">
                                <h5>África</h5>
                                <p>54 países</p>
                                <p>População: 1,3 bilhão</p>
                            </div>
                            <div class="continent-card">
                                <h5>América</h5>
                                <p>35 países</p>
                                <p>População: 1 bilhão</p>
                            </div>
                            <div class="continent-card">
                                <h5>Ásia</h5>
                                <p>50 países</p>
                                <p>População: 4,6 bilhões</p>
                            </div>
                            <div class="continent-card">
                                <h5>Europa</h5>
                                <p>50 países</p>
                                <p>População: 750 milhões</p>
                            </div>
                            <div class="continent-card">
                                <h5>Oceania</h5>
                                <p>14 países</p>
                                <p>População: 45 milhões</p>
                            </div>
                            <div class="continent-card">
                                <h5>Antártida</h5>
                                <p>Sem países</p>
                                <p>Bases científicas</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="oceans">
                        <h4>🌊 Oceanos (5):</h4>
                        <ul>
                            <li><strong>Pacífico:</strong> O maior (165 milhões km²)</li>
                            <li><strong>Atlântico:</strong> Segundo maior (106 milhões km²)</li>
                            <li><strong>Índico:</strong> Terceiro maior (70 milhões km²)</li>
                            <li><strong>Glacial Ártico:</strong> Ao redor do Polo Norte</li>
                            <li><strong>Glacial Antártico:</strong> Ao redor da Antártida</li>
                        </ul>
                    </div>
                `,
                quiz: {
                    question: "Qual é o continente mais populoso do mundo?",
                    options: ["África", "América", "Ásia", "Europa"],
                    correct: 2,
                    explanation: "A Ásia é o continente mais populoso, com cerca de 4,6 bilhões de habitantes (60% da população mundial)."
                }
            }
        ]
    },
    humana: {
        title: "Geografia Humana",
        lessons: [
            {
                id: 1,
                title: "População Brasileira",
                content: `
                    <h3>Demografia do Brasil</h3>
                    <p>O Brasil é o 6º país mais populoso do mundo, com mais de 215 milhões de habitantes.</p>
                    
                    <div class="demographic-data">
                        <h4>📊 Dados Populacionais:</h4>
                        <ul>
                            <li><strong>População Total:</strong> ~215 milhões</li>
                            <li><strong>Densidade:</strong> ~25 hab/km²</li>
                            <li><strong>Urbanização:</strong> 87% vivem em cidades</li>
                            <li><strong>Expectativa de vida:</strong> ~76 anos</li>
                            <li><strong>Taxa de crescimento:</strong> ~0,8% ao ano</li>
                        </ul>
                    </div>
                    
                    <div class="distribution">
                        <h4>🗺️ Distribuição Regional:</h4>
                        <p><strong>Sudeste:</strong> 42% da população (região mais populosa)</p>
                        <p><strong>Nordeste:</strong> 27% da população</p>
                        <p><strong>Sul:</strong> 14% da população</p>
                        <p><strong>Norte:</strong> 9% da população</p>
                        <p><strong>Centro-Oeste:</strong> 8% da população</p>
                    </div>
                    
                    <div class="info-box">
                        <h4>🏙️ Maiores Cidades:</h4>
                        <p>1. São Paulo (SP) - 12 milhões</p>
                        <p>2. Rio de Janeiro (RJ) - 6,7 milhões</p>
                        <p>3. Brasília (DF) - 3,1 milhões</p>
                    </div>
                `,
                quiz: {
                    question: "Qual porcentagem da população brasileira vive em áreas urbanas?",
                    options: ["67%", "77%", "87%", "97%"],
                    correct: 2,
                    explanation: "Cerca de 87% da população brasileira vive em áreas urbanas, caracterizando o país como altamente urbanizado."
                }
            }
        ]
    },
    ambiente: {
        title: "Meio Ambiente",
        lessons: [
            {
                id: 1,
                title: "Biomas Brasileiros",
                content: `
                    <h3>Biodiversidade do Brasil</h3>
                    <p>O Brasil possui 6 biomas terrestres, cada um com características únicas.</p>
                    
                    <div class="biomes-grid">
                        <div class="biome-card">
                            <h4>🌳 Amazônia</h4>
                            <p><strong>Área:</strong> 49% do território</p>
                            <p>Maior floresta tropical do mundo</p>
                            <p>Biodiversidade excepcional</p>
                        </div>
                        
                        <div class="biome-card">
                            <h4>🌾 Cerrado</h4>
                            <p><strong>Área:</strong> 24% do território</p>
                            <p>Savana brasileira</p>
                            <p>Nascentes de importantes rios</p>
                        </div>
                        
                        <div class="biome-card">
                            <h4>🌿 Mata Atlântica</h4>
                            <p><strong>Área:</strong> 13% do território</p>
                            <p>Muito devastada (resta 12%)</p>
                            <p>Grande biodiversidade</p>
                        </div>
                        
                        <div class="biome-card">
                            <h4>🌵 Caatinga</h4>
                            <p><strong>Área:</strong> 10% do território</p>
                            <p>Semiárido brasileiro</p>
                            <p>Vegetação adaptada à seca</p>
                        </div>
                        
                        <div class="biome-card">
                            <h4>🌾 Pampa</h4>
                            <p><strong>Área:</strong> 2% do território</p>
                            <p>Campos do Sul</p>
                            <p>Pecuária extensiva</p>
                        </div>
                        
                        <div class="biome-card">
                            <h4>🌊 Pantanal</h4>
                            <p><strong>Área:</strong> 2% do território</p>
                            <p>Maior planície alagável</p>
                            <p>Rica fauna silvestre</p>
                        </div>
                    </div>
                    
                    <div class="warning-box">
                        <h4>⚠️ Ameaças Ambientais:</h4>
                        <ul>
                            <li>Desmatamento</li>
                            <li>Queimadas</li>
                            <li>Poluição de rios</li>
                            <li>Perda de biodiversidade</li>
                        </ul>
                    </div>
                `,
                quiz: {
                    question: "Qual é o maior bioma brasileiro em extensão?",
                    options: ["Cerrado", "Amazônia", "Mata Atlântica", "Caatinga"],
                    correct: 1,
                    explanation: "A Amazônia é o maior bioma brasileiro, ocupando 49% do território nacional."
                }
            }
        ]
    }
};

// Informações das Regiões
const regionsInfo = {
    norte: {
        name: "Região Norte",
        icon: "🌳",
        color: "#27ae60",
        states: ["Acre", "Amapá", "Amazonas", "Pará", "Rondônia", "Roraima", "Tocantins"],
        capital: "Manaus é a maior cidade",
        characteristics: [
            "Maior região em extensão territorial",
            "Floresta Amazônica",
            "Bacia Hidrográfica Amazônica",
            "Clima equatorial",
            "Menor densidade demográfica"
        ]
    },
    nordeste: {
        name: "Região Nordeste",
        icon: "☀️",
        color: "#e67e22",
        states: ["Maranhão", "Piauí", "Ceará", "RN", "Paraíba", "Pernambuco", "Alagoas", "Sergipe", "Bahia"],
        capital: "Salvador foi a primeira capital do Brasil",
        characteristics: [
            "9 estados - maior número",
            "Berço da colonização",
            "Rica cultura popular",
            "Sertão com clima semiárido",
            "Litoral paradisíaco"
        ]
    },
    centrooeste: {
        name: "Região Centro-Oeste",
        icon: "🚜",
        color: "#f39c12",
        states: ["Goiás", "Mato Grosso", "MS", "Distrito Federal"],
        capital: "Brasília - capital do país",
        characteristics: [
            "Planalto Central",
            "Bioma Cerrado predominante",
            "Agropecuária forte",
            "Pantanal - maior planície alagável",
            "Sede do governo federal"
        ]
    },
    sudeste: {
        name: "Região Sudeste",
        icon: "🏙️",
        color: "#3498db",
        states: ["São Paulo", "Rio de Janeiro", "Minas Gerais", "Espírito Santo"],
        capital: "São Paulo é a maior cidade",
        characteristics: [
            "Região mais populosa",
            "Maior economia do país",
            "Altamente industrializada",
            "Grande concentração urbana",
            "Centro financeiro do Brasil"
        ]
    },
    sul: {
        name: "Região Sul",
        icon: "❄️",
        color: "#9b59b6",
        states: ["Paraná", "Santa Catarina", "Rio Grande do Sul"],
        capital: "Porto Alegre, Curitiba, Florianópolis",
        characteristics: [
            "Menor região em extensão",
            "Clima subtropical",
            "Forte influência europeia",
            "Neve em algumas áreas",
            "Agricultura diversificada"
        ]
    }
};

// Jogo de Capitais
let capitalGame = {
    score: 0,
    correct: 0,
    streak: 0,
    questions: [
        // Brasil
        { country: "Brasil", capital: "Brasília", options: ["Brasília", "São Paulo", "Rio de Janeiro", "Salvador"] },
        { country: "Acre", capital: "Rio Branco", options: ["Rio Branco", "Manaus", "Porto Velho", "Macapá"] },
        { country: "Bahia", capital: "Salvador", options: ["Salvador", "Recife", "Fortaleza", "João Pessoa"] },
        { country: "São Paulo", capital: "São Paulo", options: ["São Paulo", "Campinas", "Santos", "Guarulhos"] },
        { country: "Minas Gerais", capital: "Belo Horizonte", options: ["Belo Horizonte", "Brasília", "Goiânia", "Cuiabá"] },
        
        // América do Sul
        { country: "Argentina", capital: "Buenos Aires", options: ["Buenos Aires", "Montevidéu", "Santiago", "Lima"] },
        { country: "Chile", capital: "Santiago", options: ["Santiago", "Lima", "Quito", "Bogotá"] },
        { country: "Peru", capital: "Lima", options: ["Lima", "Quito", "La Paz", "Caracas"] },
        
        // Europa
        { country: "França", capital: "Paris", options: ["Paris", "Londres", "Berlim", "Roma"] },
        { country: "Itália", capital: "Roma", options: ["Roma", "Milão", "Veneza", "Florença"] },
        { country: "Espanha", capital: "Madrid", options: ["Madrid", "Barcelona", "Lisboa", "Sevilha"] },
        
        // Outros
        { country: "Estados Unidos", capital: "Washington D.C.", options: ["Washington D.C.", "Nova York", "Los Angeles", "Chicago"] },
        { country: "China", capital: "Pequim", options: ["Pequim", "Xangai", "Hong Kong", "Taiwan"] },
        { country: "Japão", capital: "Tóquio", options: ["Tóquio", "Osaka", "Kyoto", "Hiroshima"] }
    ]
};

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    updateUserInfo();
    setupModals();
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

function setupModals() {
    const regionModal = document.getElementById('region-modal');
    const lessonModal = document.getElementById('lesson-modal');
    
    [regionModal, lessonModal].forEach(modal => {
        const span = modal.querySelector('.close');
        span.onclick = function() {
            modal.style.display = 'none';
        };
        window.onclick = function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        };
    });
}

function showRegionInfo(regionId) {
    const region = regionsInfo[regionId];
    if (!region) return;
    
    const modal = document.getElementById('region-modal');
    const content = document.getElementById('region-content');
    
    content.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 4rem; margin-bottom: 20px;">${region.icon}</div>
            <h2 style="color: ${region.color}">${region.name}</h2>
        </div>
        
        <div class="region-info">
            <h4>Estados:</h4>
            <div class="states-list">
                ${region.states.map(state => `<span class="state-tag">${state}</span>`).join('')}
            </div>
            
            <h4 style="margin-top: 20px;">Características:</h4>
            <ul>
                ${region.characteristics.map(char => `<li>${char}</li>`).join('')}
            </ul>
            
            <div class="highlight-box">
                <strong>${region.capital}</strong>
            </div>
            
            <button class="quiz-button" onclick="document.getElementById('region-modal').style.display='none'">
                Fechar
            </button>
        </div>
    `;
    
    modal.style.display = 'block';
    
    if (typeof gameSystem !== 'undefined') {
        gameSystem.addPoints('geografia', 10);
    }
}

// Funções das Lições
function startGeoLesson(category) {
    const modal = document.getElementById('lesson-modal');
    const content = document.getElementById('lesson-content');
    const lessons = geografiaContent[category];
    
    if (!lessons) return;
    
    content.innerHTML = `
        <h2>${lessons.title}</h2>
        <div class="lessons-list">
            ${lessons.lessons.map(lesson => `
                <div class="lesson-item" onclick="openGeoLesson('${category}', ${lesson.id})">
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
}

function openGeoLesson(category, lessonId) {
    const lesson = geografiaContent[category].lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    const content = document.getElementById('lesson-content');
    content.innerHTML = `
        <div class="lesson-header">
            <button class="back-button" onclick="startGeoLesson('${category}')">
                <i class="fas fa-arrow-left"></i> Voltar
            </button>
            <h2>${lesson.title}</h2>
        </div>
        <div class="lesson-body">
            ${lesson.content}
            <div class="lesson-actions">
                <button class="quiz-button" onclick="startGeoQuiz('${category}', ${lessonId})">
                    <i class="fas fa-question-circle"></i> Fazer Quiz
                </button>
            </div>
        </div>
    `;
}

function startGeoQuiz(category, lessonId) {
    const lesson = geografiaContent[category].lessons.find(l => l.id === lessonId);
    if (!lesson || !lesson.quiz) return;
    
    const content = document.getElementById('lesson-content');
    content.innerHTML = `
        <div class="lesson-header">
            <button class="back-button" onclick="openGeoLesson('${category}', ${lessonId})">
                <i class="fas fa-arrow-left"></i> Voltar
            </button>
            <h2>Quiz - ${lesson.title}</h2>
        </div>
        <div class="quiz-container">
            <div class="question">
                <h4>${lesson.quiz.question}</h4>
                <ul class="options">
                    ${lesson.quiz.options.map((option, index) => `
                        <li onclick="selectGeoOption(this, ${index})" data-index="${index}">
                            ${option}
                        </li>
                    `).join('')}
                </ul>
            </div>
            <button class="quiz-button" onclick="submitGeoQuiz('${category}', ${lessonId})">
                <i class="fas fa-check"></i> Enviar Resposta
            </button>
        </div>
    `;
}

function selectGeoOption(element, index) {
    element.parentElement.querySelectorAll('li').forEach(li => li.classList.remove('selected'));
    element.classList.add('selected');
    element.parentElement.dataset.selected = index;
}

function submitGeoQuiz(category, lessonId) {
    const lesson = geografiaContent[category].lessons.find(l => l.id === lessonId);
    const selectedElement = document.querySelector('.options');
    const selected = parseInt(selectedElement.dataset.selected);
    
    if (selected === undefined) {
        alert('Por favor, selecione uma resposta!');
        return;
    }
    
    const isCorrect = selected === lesson.quiz.correct;
    const points = isCorrect ? 50 : 10;
    
    if (typeof gameSystem !== 'undefined') {
        gameSystem.addPoints('geografia', points);
        if (isCorrect) {
            gameSystem.unlockBadge('geografia-iniciante');
        }
    }
    
    const userData = JSON.parse(localStorage.getItem('eduGameUserData') || '{}');
    userData.totalPoints = (userData.totalPoints || 0) + points;
    userData.subjectPoints = userData.subjectPoints || {};
    userData.subjectPoints.geografia = (userData.subjectPoints.geografia || 0) + points;
    localStorage.setItem('eduGameUserData', JSON.stringify(userData));
    
    updateUserInfo();
    
    const content = document.getElementById('lesson-content');
    content.innerHTML = `
        <div class="quiz-result ${isCorrect ? 'correct' : 'incorrect'}">
            <div class="result-icon">${isCorrect ? '🎉' : '❌'}</div>
            <h2>${isCorrect ? 'Correto!' : 'Incorreto'}</h2>
            <p>${isCorrect ? 'Você está dominando a geografia!' : 'Continue explorando o mundo!'}</p>
            ${lesson.quiz.explanation ? `<div class="explanation"><strong>Explicação:</strong> ${lesson.quiz.explanation}</div>` : ''}
            <div class="points-earned">
                <i class="fas fa-star"></i>
                <span>+${points} pontos</span>
            </div>
            <div class="result-actions">
                <button class="quiz-button" onclick="openGeoLesson('${category}', ${lessonId})">
                    <i class="fas fa-book"></i> Rever Lição
                </button>
                <button class="quiz-button" onclick="startGeoLesson('${category}')">
                    <i class="fas fa-list"></i> Outras Lições
                </button>
            </div>
        </div>
    `;
}

// Jogo de Capitais
function startCapitalGame() {
    const question = capitalGame.questions[Math.floor(Math.random() * capitalGame.questions.length)];
    capitalGame.currentQuestion = question;
    
    document.getElementById('capital-question').textContent = `Qual é a capital de ${question.country}?`;
    
    const optionsContainer = document.getElementById('capital-options');
    optionsContainer.innerHTML = question.options.map(option => `
        <button class="capital-option" onclick="checkCapitalAnswer('${option}')">${option}</button>
    `).join('');
}

function checkCapitalAnswer(selectedCapital) {
    const correctCapital = capitalGame.currentQuestion.capital;
    const isCorrect = selectedCapital === correctCapital;
    
    if (isCorrect) {
        capitalGame.correct++;
        capitalGame.streak++;
        capitalGame.score += 15 + (capitalGame.streak * 2);
        document.getElementById('capital-question').innerHTML = `✅ Correto! A capital é ${correctCapital}`;
        
        if (typeof gameSystem !== 'undefined') {
            gameSystem.addPoints('geografia', 20);
        }
    } else {
        capitalGame.streak = 0;
        document.getElementById('capital-question').innerHTML = `❌ Incorreto. A capital de ${capitalGame.currentQuestion.country} é ${correctCapital}`;
    }
    
    updateCapitalGameStats();
    
    setTimeout(() => {
        startCapitalGame();
    }, 2500);
}

function updateCapitalGameStats() {
    document.getElementById('capital-score').textContent = capitalGame.score;
    document.getElementById('capital-correct').textContent = capitalGame.correct;
    document.getElementById('capital-streak').textContent = capitalGame.streak;
}

// Estilos específicos de Geografia
const geoStyles = document.createElement('style');
geoStyles.textContent = `
    .interactive-map-section {
        background: white;
        border-radius: 20px;
        padding: 30px;
        margin-bottom: 40px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }
    
    .regions-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        margin-top: 20px;
    }
    
    .region-card {
        padding: 30px;
        border-radius: 15px;
        text-align: center;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    
    .region-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
    }
    
    .region-card.norte {
        background: linear-gradient(135deg, #27ae60, #229954);
        color: white;
    }
    
    .region-card.nordeste {
        background: linear-gradient(135deg, #e67e22, #d35400);
        color: white;
    }
    
    .region-card.centrooeste {
        background: linear-gradient(135deg, #f39c12, #e67e22);
        color: white;
    }
    
    .region-card.sudeste {
        background: linear-gradient(135deg, #3498db, #2980b9);
        color: white;
    }
    
    .region-card.sul {
        background: linear-gradient(135deg, #9b59b6, #8e44ad);
        color: white;
    }
    
    .region-card i {
        font-size: 3rem;
        margin-bottom: 15px;
    }
    
    .geo-game {
        background: white;
        border-radius: 20px;
        padding: 30px;
        margin: 40px 0;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }
    
    .capital-game {
        max-width: 600px;
        margin: 0 auto;
    }
    
    .geo-question {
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
    
    .capital-options {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
        margin: 20px 0;
    }
    
    .capital-option {
        padding: 20px;
        font-size: 1.1rem;
        font-weight: bold;
        background: linear-gradient(45deg, #27ae60, #229954);
        color: white;
        border: none;
        border-radius: 15px;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .capital-option:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(39, 174, 96, 0.3);
    }
    
    .geo-facts {
        background: white;
        border-radius: 20px;
        padding: 30px;
        margin-top: 40px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }
    
    .facts-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-top: 20px;
    }
    
    .fact-card {
        background: linear-gradient(135deg, #f8f9fa, #ecf0f1);
        padding: 25px;
        border-radius: 15px;
        text-align: center;
        border-left: 4px solid #27ae60;
    }
    
    .fact-card i {
        font-size: 2.5rem;
        color: #27ae60;
        margin-bottom: 15px;
    }
    
    .states-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 10px;
        margin: 15px 0;
    }
    
    .state-badge, .state-tag {
        background: #27ae60;
        color: white;
        padding: 8px 15px;
        border-radius: 20px;
        display: inline-block;
        margin: 5px;
        font-size: 0.9rem;
    }
    
    .relief-types, .biomes-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        margin: 20px 0;
    }
    
    .relief-item, .biome-card {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 15px;
        text-align: center;
    }
    
    .continent-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 15px;
        margin: 20px 0;
    }
    
    .continent-card {
        background: linear-gradient(135deg, #3498db, #2980b9);
        color: white;
        padding: 20px;
        border-radius: 15px;
        text-align: center;
    }
    
    .demographic-data, .distribution {
        background: #e8f4f8;
        padding: 20px;
        border-radius: 15px;
        margin: 20px 0;
    }
    
    .region-info {
        margin-top: 20px;
    }
    
    .states-list {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin: 15px 0;
    }
    
    .highlight-box {
        background: linear-gradient(45deg, #27ae60, #229954);
        color: white;
        padding: 15px;
        border-radius: 10px;
        text-align: center;
        margin: 20px 0;
    }
    
    @media (max-width: 768px) {
        .regions-grid {
            grid-template-columns: 1fr;
        }
        
        .capital-options {
            grid-template-columns: 1fr;
        }
        
        .facts-grid {
            grid-template-columns: 1fr;
        }
    }
`;

document.head.appendChild(geoStyles);