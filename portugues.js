// Conteúdo específico de Português
const portuguesContent = {
    gramatica: {
        title: "Gramática Portuguesa",
        lessons: [
            {
                id: 1,
                title: "Classes Gramaticais - Substantivos",
                content: `
                    <h3>O que são Substantivos?</h3>
                    <p>Substantivos são palavras que nomeiam seres, objetos, fenômenos, lugares, qualidades, ações, estados, sentimentos, etc.</p>
                    
                    <h4>Tipos de Substantivos:</h4>
                    <ul>
                        <li><strong>Comuns:</strong> mesa, casa, pessoa</li>
                        <li><strong>Próprios:</strong> Maria, Brasil, São Paulo</li>
                        <li><strong>Concretos:</strong> livro, árvore, cachorro</li>
                        <li><strong>Abstratos:</strong> amor, felicidade, saudade</li>
                    </ul>
                    
                    <div class="example-box">
                        <h4>Exemplo:</h4>
                        <p>"O <em>gato</em> (substantivo comum, concreto) de <em>Maria</em> (substantivo próprio) demonstrava grande <em>carinho</em> (substantivo abstrato)."</p>
                    </div>
                `,
                quiz: {
                    question: "Qual das palavras abaixo é um substantivo abstrato?",
                    options: ["Casa", "Felicidade", "Livro", "Mesa"],
                    correct: 1,
                    explanation: "Felicidade é um substantivo abstrato pois nomeia um sentimento, algo que não podemos tocar."
                }
            },
            {
                id: 2,
                title: "Classes Gramaticais - Verbos",
                content: `
                    <h3>O que são Verbos?</h3>
                    <p>Verbos são palavras que indicam ação, estado, fenômeno da natureza ou mudança de estado.</p>
                    
                    <h4>Tipos de Verbos:</h4>
                    <ul>
                        <li><strong>Ação:</strong> correr, estudar, trabalhar</li>
                        <li><strong>Estado:</strong> ser, estar, parecer</li>
                        <li><strong>Fenômeno:</strong> chover, nevar, amanhecer</li>
                    </ul>
                    
                    <h4>Tempos Verbais Principais:</h4>
                    <ul>
                        <li><strong>Presente:</strong> eu estudo</li>
                        <li><strong>Pretérito:</strong> eu estudei</li>
                        <li><strong>Futuro:</strong> eu estudarei</li>
                    </ul>
                    
                    <div class="example-box">
                        <h4>Exemplo:</h4>
                        <p>"Ela <em>estuda</em> (presente) todos os dias e <em>estudará</em> (futuro) para a prova amanhã."</p>
                    </div>
                `,
                quiz: {
                    question: "Em qual tempo verbal está o verbo na frase: 'Amanhã eu estudarei matemática'?",
                    options: ["Presente", "Pretérito", "Futuro", "Gerúndio"],
                    correct: 2,
                    explanation: "O verbo 'estudarei' está no futuro do presente, indicando uma ação que ainda vai acontecer."
                }
            }
        ]
    },
    literatura: {
        title: "Literatura Brasileira",
        lessons: [
            {
                id: 1,
                title: "Barroco no Brasil",
                content: `
                    <h3>O Barroco Brasileiro (1601-1768)</h3>
                    <p>O Barroco foi o primeiro movimento literário do Brasil, caracterizado pelo conflito entre fé e razão, espírito e carne.</p>
                    
                    <h4>Características:</h4>
                    <ul>
                        <li>Linguagem rebuscada e complexa</li>
                        <li>Uso de antíteses e paradoxos</li>
                        <li>Temas religiosos e moralizantes</li>
                        <li>Cultismo (jogo de palavras) e conceptismo (jogo de ideias)</li>
                    </ul>
                    
                    <h4>Principais Autores:</h4>
                    <ul>
                        <li><strong>Gregório de Matos:</strong> "Boca do Inferno"</li>
                        <li><strong>Padre Antônio Vieira:</strong> Sermões</li>
                    </ul>
                    
                    <div class="example-box">
                        <h4>Exemplo - Gregório de Matos:</h4>
                        <p><em>"Triste Bahia! Oh quão dessemelhante<br>
                        Estás e estou do nosso antigo estado!"</em></p>
                    </div>
                `,
                quiz: {
                    question: "Qual autor barroco era conhecido como 'Boca do Inferno'?",
                    options: ["Padre Vieira", "Gregório de Matos", "Tomás Antônio Gonzaga", "Cláudio Manuel da Costa"],
                    correct: 1,
                    explanation: "Gregório de Matos era chamado de 'Boca do Inferno' devido às suas sátiras mordazes contra a sociedade baiana."
                }
            }
        ]
    },
    redacao: {
        title: "Técnicas de Redação",
        lessons: [
            {
                id: 1,
                title: "Estrutura da Dissertação",
                content: `
                    <h3>Como Estruturar uma Dissertação</h3>
                    <p>A dissertação é um texto que defende um ponto de vista através de argumentos consistentes.</p>
                    
                    <h4>Estrutura Básica:</h4>
                    <div class="structure-box">
                        <div class="structure-item">
                            <h5>1. Introdução</h5>
                            <p>• Apresentação do tema<br>• Tese (ponto de vista)<br>• Contextualização</p>
                        </div>
                        <div class="structure-item">
                            <h5>2. Desenvolvimento</h5>
                            <p>• Argumentos (2-3 parágrafos)<br>• Exemplos e dados<br>• Contra-argumentos</p>
                        </div>
                        <div class="structure-item">
                            <h5>3. Conclusão</h5>
                            <p>• Retomada da tese<br>• Síntese dos argumentos<br>• Proposta de solução</p>
                        </div>
                    </div>
                    
                    <div class="tip-box">
                        <h4>💡 Dica Importante:</h4>
                        <p>Use conectivos para ligar suas ideias: "além disso", "portanto", "entretanto", "dessa forma".</p>
                    </div>
                `,
                quiz: {
                    question: "Qual é a função principal da introdução em uma dissertação?",
                    options: ["Apresentar a conclusão", "Desenvolver argumentos", "Apresentar o tema e a tese", "Dar exemplos"],
                    correct: 2,
                    explanation: "A introdução deve apresentar o tema e deixar clara qual é a tese (ponto de vista) que será defendida."
                }
            }
        ]
    },
    interpretacao: {
        title: "Interpretação de Textos",
        lessons: [
            {
                id: 1,
                title: "Como Interpretar um Texto",
                content: `
                    <h3>Técnicas de Interpretação</h3>
                    <p>Interpretar um texto vai além de apenas ler as palavras. É necessário compreender o sentido global e as entrelinhas.</p>
                    
                    <h4>Passos para uma Boa Interpretação:</h4>
                    <ol>
                        <li><strong>Leitura Atenta:</strong> Leia o texto completo pelo menos duas vezes</li>
                        <li><strong>Identifique o Tema:</strong> Sobre o que o texto fala?</li>
                        <li><strong>Encontre a Ideia Principal:</strong> Qual é a mensagem central?</li>
                        <li><strong>Observe o Contexto:</strong> Quando e onde foi escrito?</li>
                        <li><strong>Analise as Entrelinhas:</strong> O que está implícito?</li>
                    </ol>
                    
                    <div class="strategy-box">
                        <h4>Estratégias Importantes:</h4>
                        <ul>
                            <li>Sublinhe palavras-chave</li>
                            <li>Identifique conectivos</li>
                            <li>Observe pronomes e a quem se referem</li>
                            <li>Analise o tom do texto (irônico, sério, humorístico)</li>
                        </ul>
                    </div>
                    
                    <div class="warning-box">
                        <h4>⚠️ Cuidado com:</h4>
                        <p>Não confunda interpretação com opinião pessoal. Baseie-se sempre no que está escrito no texto.</p>
                    </div>
                `,
                quiz: {
                    question: "Qual é o primeiro passo para uma boa interpretação de texto?",
                    options: ["Identificar o tema", "Leitura atenta", "Analisar entrelinhas", "Encontrar a conclusão"],
                    correct: 1,
                    explanation: "A leitura atenta é fundamental - é recomendado ler o texto pelo menos duas vezes antes de tentar interpretá-lo."
                }
            }
        ]
    }
};

// Inicialização da página de Português
document.addEventListener('DOMContentLoaded', function() {
    if (typeof gameSystem === 'undefined') {
        // Se gameSystem não existe, cria uma versão simplificada
        window.gameSystem = {
            addPoints: function(subject, points) {
                console.log(`Adicionados ${points} pontos em ${subject}`);
            },
            unlockBadge: function(badge) {
                console.log(`Badge desbloqueada: ${badge}`);
            }
        };
    }
    
    // Atualizar informações do usuário se disponível
    updateUserInfo();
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

function startLesson(category) {
    const modal = document.getElementById('lesson-modal');
    const content = document.getElementById('lesson-content');
    const lessons = portuguesContent[category];
    
    if (!lessons) return;
    
    content.innerHTML = `
        <h2>${lessons.title}</h2>
        <div class="lessons-list">
            ${lessons.lessons.map(lesson => `
                <div class="lesson-item" onclick="openLesson('${category}', ${lesson.id})">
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
    
    // Fechar modal
    modal.querySelector('.close').onclick = function() {
        modal.style.display = 'none';
    };
    
    modal.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}

function openLesson(category, lessonId) {
    const lesson = portuguesContent[category].lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    const content = document.getElementById('lesson-content');
    content.innerHTML = `
        <div class="lesson-header">
            <button class="back-button" onclick="startLesson('${category}')">
                <i class="fas fa-arrow-left"></i> Voltar
            </button>
            <h2>${lesson.title}</h2>
        </div>
        
        <div class="lesson-body">
            ${lesson.content}
            
            <div class="lesson-actions">
                <button class="quiz-button" onclick="startPortuguesQuiz('${category}', ${lessonId})">
                    <i class="fas fa-question-circle"></i> Fazer Quiz
                </button>
            </div>
        </div>
    `;
}

function startPortuguesQuiz(category, lessonId) {
    const lesson = portuguesContent[category].lessons.find(l => l.id === lessonId);
    if (!lesson || !lesson.quiz) return;
    
    const content = document.getElementById('lesson-content');
    content.innerHTML = `
        <div class="lesson-header">
            <button class="back-button" onclick="openLesson('${category}', ${lessonId})">
                <i class="fas fa-arrow-left"></i> Voltar
            </button>
            <h2>Quiz - ${lesson.title}</h2>
        </div>
        
        <div class="quiz-container">
            <div class="question">
                <h4>${lesson.quiz.question}</h4>
                <ul class="options">
                    ${lesson.quiz.options.map((option, index) => `
                        <li onclick="selectQuizOption(this, ${index})" data-index="${index}">
                            ${option}
                        </li>
                    `).join('')}
                </ul>
            </div>
            <button class="quiz-button" onclick="submitPortuguesQuiz('${category}', ${lessonId})">
                <i class="fas fa-check"></i> Enviar Resposta
            </button>
        </div>
    `;
}

function selectQuizOption(element, index) {
    element.parentElement.querySelectorAll('li').forEach(li => li.classList.remove('selected'));
    element.classList.add('selected');
    element.parentElement.dataset.selected = index;
}

function submitPortuguesQuiz(category, lessonId) {
    const lesson = portuguesContent[category].lessons.find(l => l.id === lessonId);
    const selectedElement = document.querySelector('.options');
    const selected = parseInt(selectedElement.dataset.selected);
    
    if (selected === undefined) {
        alert('Por favor, selecione uma resposta!');
        return;
    }
    
    const isCorrect = selected === lesson.quiz.correct;
    const points = isCorrect ? 50 : 10;
    
    // Adicionar pontos se gameSystem estiver disponível
    if (typeof gameSystem !== 'undefined') {
        gameSystem.addPoints('portugues', points);
        if (isCorrect) {
            gameSystem.unlockBadge('portugues-iniciante');
        }
    }
    
    // Atualizar localStorage diretamente
    const userData = JSON.parse(localStorage.getItem('eduGameUserData') || '{}');
    userData.totalPoints = (userData.totalPoints || 0) + points;
    userData.subjectPoints = userData.subjectPoints || {};
    userData.subjectPoints.portugues = (userData.subjectPoints.portugues || 0) + points;
    localStorage.setItem('eduGameUserData', JSON.stringify(userData));
    
    // Atualizar UI
    updateUserInfo();
    
    const content = document.getElementById('lesson-content');
    content.innerHTML = `
        <div class="quiz-result ${isCorrect ? 'correct' : 'incorrect'}">
            <div class="result-icon">
                ${isCorrect ? '🎉' : '❌'}
            </div>
            <h2>${isCorrect ? 'Correto!' : 'Incorreto'}</h2>
            <p>${isCorrect ? 'Parabéns! Você acertou a questão.' : 'Não foi dessa vez, mas continue estudando!'}</p>
            ${lesson.quiz.explanation ? `<div class="explanation"><strong>Explicação:</strong> ${lesson.quiz.explanation}</div>` : ''}
            <div class="points-earned">
                <i class="fas fa-star"></i>
                <span>+${points} pontos</span>
            </div>
            <div class="result-actions">
                <button class="quiz-button" onclick="openLesson('${category}', ${lessonId})">
                    <i class="fas fa-book"></i> Rever Lição
                </button>
                <button class="quiz-button" onclick="startLesson('${category}')">
                    <i class="fas fa-list"></i> Outras Lições
                </button>
            </div>
        </div>
    `;
}

// Adicionar estilos específicos para português
const style = document.createElement('style');
style.textContent = `
    .lessons-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
        margin-top: 40px;
    }
    
    .lesson-card {
        background: white;
        border-radius: 15px;
        padding: 30px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        transition: transform 0.3s ease;
        border: 2px solid transparent;
    }
    
    .lesson-card:hover {
        transform: translateY(-5px);
        border-color: #e74c3c;
    }
    
    .lesson-icon {
        width: 60px;
        height: 60px;
        background: linear-gradient(45deg, #e74c3c, #c0392b);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        margin-bottom: 20px;
    }
    
    .lesson-topics {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin: 15px 0;
    }
    
    .topic {
        background: #f8f9fa;
        padding: 5px 12px;
        border-radius: 15px;
        font-size: 0.8rem;
        color: #666;
    }
    
    .lesson-button {
        background: linear-gradient(45deg, #e74c3c, #c0392b);
        color: white;
        border: none;
        padding: 12px 25px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: bold;
        transition: transform 0.3s ease;
        width: 100%;
    }
    
    .lesson-button:hover {
        transform: translateY(-2px);
    }
    
    .lessons-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }
    
    .lesson-item {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 10px;
        cursor: pointer;
        transition: background 0.3s ease;
        position: relative;
    }
    
    .lesson-item:hover {
        background: #e9ecef;
    }
    
    .lesson-points {
        position: absolute;
        top: 15px;
        right: 15px;
        color: #f39c12;
        font-weight: bold;
    }
    
    .example-box, .tip-box, .warning-box, .strategy-box {
        margin: 20px 0;
        padding: 20px;
        border-radius: 10px;
        border-left: 4px solid;
    }
    
    .example-box {
        background: #f8f9fa;
        border-color: #6c757d;
    }
    
    .tip-box {
        background: #d1ecf1;
        border-color: #17a2b8;
    }
    
    .warning-box {
        background: #f8d7da;
        border-color: #dc3545;
    }
    
    .strategy-box {
        background: #d4edda;
        border-color: #28a745;
    }
    
    .structure-box {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        margin: 20px 0;
    }
    
    .structure-item {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 10px;
        text-align: center;
    }
    
    .lesson-header {
        display: flex;
        align-items: center;
        gap: 20px;
        margin-bottom: 30px;
        padding-bottom: 20px;
        border-bottom: 2px solid #f8f9fa;
    }
    
    .back-button {
        background: #6c757d;
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 20px;
        cursor: pointer;
        transition: background 0.3s ease;
    }
    
    .back-button:hover {
        background: #5a6268;
    }
    
    .lesson-actions {
        margin-top: 40px;
        text-align: center;
    }
    
    .quiz-result {
        text-align: center;
        padding: 40px;
    }
    
    .quiz-result.correct {
        background: linear-gradient(135deg, #d4edda, #c3e6cb);
        color: #155724;
    }
    
    .quiz-result.incorrect {
        background: linear-gradient(135deg, #f8d7da, #f5c6cb);
        color: #721c24;
    }
    
    .result-icon {
        font-size: 4rem;
        margin-bottom: 20px;
    }
    
    .explanation {
        background: rgba(255, 255, 255, 0.7);
        padding: 15px;
        border-radius: 10px;
        margin: 20px 0;
        text-align: left;
    }
    
    .points-earned {
        font-size: 1.5rem;
        font-weight: bold;
        margin: 20px 0;
        color: #f39c12;
    }
    
    .result-actions {
        display: flex;
        gap: 15px;
        justify-content: center;
        flex-wrap: wrap;
    }
    
    .result-actions .quiz-button {
        flex: 1;
        min-width: 150px;
    }
`;

document.head.appendChild(style);