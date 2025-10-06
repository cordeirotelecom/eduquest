// Conteúdo específico de Matemática
const matematicaContent = {
    operacoes: {
        title: "Operações Básicas",
        lessons: [
            {
                id: 1,
                title: "Adição e Subtração",
                content: `
                    <h3>Adição (+)</h3>
                    <p>A adição é a operação que junta quantidades. É representada pelo símbolo <strong>+</strong>.</p>
                    
                    <div class="math-example">
                        <h4>Exemplo:</h4>
                        <p class="big-math">15 + 23 = 38</p>
                        <p>Quinze <em>mais</em> vinte e três <em>igual a</em> trinta e oito</p>
                    </div>
                    
                    <h4>Propriedades da Adição:</h4>
                    <ul>
                        <li><strong>Comutativa:</strong> a + b = b + a</li>
                        <li><strong>Associativa:</strong> (a + b) + c = a + (b + c)</li>
                        <li><strong>Elemento neutro:</strong> a + 0 = a</li>
                    </ul>
                    
                    <h3>Subtração (−)</h3>
                    <p>A subtração é a operação que retira uma quantidade de outra. É representada pelo símbolo <strong>−</strong>.</p>
                    
                    <div class="math-example">
                        <h4>Exemplo:</h4>
                        <p class="big-math">50 − 18 = 32</p>
                        <p>Cinquenta <em>menos</em> dezoito <em>igual a</em> trinta e dois</p>
                    </div>
                    
                    <div class="tip-box">
                        <h4>💡 Dica:</h4>
                        <p>Para verificar uma subtração, some o resultado com o número que foi subtraído: 32 + 18 = 50 ✓</p>
                    </div>
                `,
                quiz: {
                    question: "Quanto é 247 + 156?",
                    options: ["403", "393", "413", "383"],
                    correct: 0,
                    explanation: "247 + 156 = 403. Podemos calcular: 200 + 100 = 300, 40 + 50 = 90, 7 + 6 = 13. Total: 300 + 90 + 13 = 403."
                }
            },
            {
                id: 2,
                title: "Multiplicação e Divisão",
                content: `
                    <h3>Multiplicação (×)</h3>
                    <p>A multiplicação é uma adição repetida. É representada pelos símbolos <strong>×</strong> ou <strong>*</strong>.</p>
                    
                    <div class="math-example">
                        <h4>Exemplo:</h4>
                        <p class="big-math">7 × 8 = 56</p>
                        <p>Sete <em>vezes</em> oito <em>igual a</em> cinquenta e seis</p>
                        <p>Isso é o mesmo que: 7 + 7 + 7 + 7 + 7 + 7 + 7 + 7 = 56</p>
                    </div>
                    
                    <h4>Propriedades da Multiplicação:</h4>
                    <ul>
                        <li><strong>Comutativa:</strong> a × b = b × a</li>
                        <li><strong>Associativa:</strong> (a × b) × c = a × (b × c)</li>
                        <li><strong>Distributiva:</strong> a × (b + c) = (a × b) + (a × c)</li>
                        <li><strong>Elemento neutro:</strong> a × 1 = a</li>
                    </ul>
                    
                    <h3>Divisão (÷)</h3>
                    <p>A divisão é a operação que reparte uma quantidade. É representada pelos símbolos <strong>÷</strong> ou <strong>/</strong>.</p>
                    
                    <div class="math-example">
                        <h4>Exemplo:</h4>
                        <p class="big-math">84 ÷ 12 = 7</p>
                        <p>Oitenta e quatro <em>dividido por</em> doze <em>igual a</em> sete</p>
                    </div>
                    
                    <div class="strategy-box">
                        <h4>🎯 Estratégia para Tabuada:</h4>
                        <p>Use o jogo da tabuada abaixo para praticar! Comece com números menores e vá aumentando a dificuldade.</p>
                    </div>
                `,
                quiz: {
                    question: "Se 144 ÷ 12 = 12, quanto é 12 × 12?",
                    options: ["144", "124", "134", "154"],
                    correct: 0,
                    explanation: "A multiplicação e divisão são operações inversas. Se 144 ÷ 12 = 12, então 12 × 12 = 144."
                }
            }
        ]
    },
    fracoes: {
        title: "Frações",
        lessons: [
            {
                id: 1,
                title: "O que são Frações?",
                content: `
                    <h3>Conceito de Fração</h3>
                    <p>Uma fração representa uma ou mais partes iguais de um todo.</p>
                    
                    <div class="fraction-visual">
                        <h4>Estrutura de uma Fração:</h4>
                        <div class="fraction-display">
                            <div class="numerator">3</div>
                            <div class="fraction-line">—</div>
                            <div class="denominator">4</div>
                        </div>
                        <div class="fraction-explanation">
                            <p><strong>Numerador (3):</strong> Quantas partes estamos considerando</p>
                            <p><strong>Denominador (4):</strong> Em quantas partes o todo foi dividido</p>
                        </div>
                    </div>
                    
                    <h4>Tipos de Frações:</h4>
                    <ul>
                        <li><strong>Próprias:</strong> numerador menor que denominador (1/2, 3/4)</li>
                        <li><strong>Impróprias:</strong> numerador maior que denominador (5/3, 7/4)</li>
                        <li><strong>Aparentes:</strong> numerador múltiplo do denominador (6/3 = 2)</li>
                        <li><strong>Equivalentes:</strong> representam a mesma quantidade (1/2 = 2/4)</li>
                    </ul>
                    
                    <div class="interactive-fraction">
                        <h4>Visualização Interativa:</h4>
                        <div class="fraction-circles">
                            <div class="circle">
                                <div class="circle-parts">
                                    <div class="part filled"></div>
                                    <div class="part filled"></div>
                                    <div class="part"></div>
                                    <div class="part"></div>
                                </div>
                                <p>2/4 = 1/2</p>
                            </div>
                        </div>
                    </div>
                `,
                quiz: {
                    question: "Qual fração representa 'três oitavos'?",
                    options: ["8/3", "3/8", "3/5", "5/8"],
                    correct: 1,
                    explanation: "Três oitavos é escrito como 3/8, onde 3 é o numerador (partes consideradas) e 8 é o denominador (total de partes)."
                }
            }
        ]
    },
    algebra: {
        title: "Álgebra Básica",
        lessons: [
            {
                id: 1,
                title: "Expressões Algébricas",
                content: `
                    <h3>O que são Expressões Algébricas?</h3>
                    <p>Expressões algébricas são combinações de números, letras (variáveis) e operações matemáticas.</p>
                    
                    <div class="algebra-examples">
                        <h4>Exemplos:</h4>
                        <ul class="expression-list">
                            <li><span class="expression">2x + 3</span> - expressão linear</li>
                            <li><span class="expression">x² + 5x - 6</span> - expressão quadrática</li>
                            <li><span class="expression">3a + 2b - 4c</span> - expressão com múltiplas variáveis</li>
                        </ul>
                    </div>
                    
                    <h4>Termos de uma Expressão:</h4>
                    <div class="term-breakdown">
                        <p>Na expressão <span class="expression">5x² + 3x - 7</span>:</p>
                        <ul>
                            <li><strong>5x²</strong> - termo quadrático (coeficiente 5)</li>
                            <li><strong>3x</strong> - termo linear (coeficiente 3)</li>
                            <li><strong>-7</strong> - termo independente</li>
                        </ul>
                    </div>
                    
                    <h4>Operações com Expressões:</h4>
                    <div class="operation-examples">
                        <h5>Soma:</h5>
                        <p>(2x + 3) + (x + 5) = 3x + 8</p>
                        
                        <h5>Subtração:</h5>
                        <p>(5x - 2) - (2x + 1) = 3x - 3</p>
                    </div>
                `,
                quiz: {
                    question: "Qual é o resultado de (3x + 4) + (2x - 1)?",
                    options: ["5x + 3", "5x + 5", "x + 3", "6x + 4"],
                    correct: 0,
                    explanation: "Somamos os termos semelhantes: 3x + 2x = 5x e 4 + (-1) = 3. Resultado: 5x + 3."
                }
            }
        ]
    },
    geometria: {
        title: "Geometria",
        lessons: [
            {
                id: 1,
                title: "Formas Geométricas Básicas",
                content: `
                    <h3>Figuras Planas</h3>
                    <p>As figuras planas são formas bidimensionais, que possuem apenas comprimento e largura.</p>
                    
                    <div class="geometry-shapes">
                        <div class="shape-item">
                            <div class="shape-visual triangle"></div>
                            <h4>Triângulo</h4>
                            <p>3 lados, 3 vértices</p>
                            <p>Soma dos ângulos: 180°</p>
                        </div>
                        
                        <div class="shape-item">
                            <div class="shape-visual square"></div>
                            <h4>Quadrado</h4>
                            <p>4 lados iguais</p>
                            <p>4 ângulos de 90°</p>
                        </div>
                        
                        <div class="shape-item">
                            <div class="shape-visual circle"></div>
                            <h4>Círculo</h4>
                            <p>Raio constante</p>
                            <p>Perímetro = 2πr</p>
                        </div>
                    </div>
                    
                    <h4>Cálculo de Áreas:</h4>
                    <div class="area-formulas">
                        <div class="formula">
                            <strong>Retângulo:</strong> A = base × altura
                        </div>
                        <div class="formula">
                            <strong>Triângulo:</strong> A = (base × altura) ÷ 2
                        </div>
                        <div class="formula">
                            <strong>Círculo:</strong> A = π × r²
                        </div>
                    </div>
                `,
                quiz: {
                    question: "Qual é a área de um retângulo com base 8 cm e altura 5 cm?",
                    options: ["40 cm²", "26 cm²", "13 cm²", "80 cm²"],
                    correct: 0,
                    explanation: "A área do retângulo é base × altura = 8 × 5 = 40 cm²."
                }
            }
        ]
    },
    estatistica: {
        title: "Estatística e Probabilidade",
        lessons: [
            {
                id: 1,
                title: "Médias e Dados",
                content: `
                    <h3>Medidas de Tendência Central</h3>
                    <p>São valores que representam um conjunto de dados de forma resumida.</p>
                    
                    <h4>Tipos de Média:</h4>
                    <div class="stats-types">
                        <div class="stat-type">
                            <h5>Média Aritmética</h5>
                            <p>Soma de todos os valores dividida pela quantidade de valores</p>
                            <div class="formula">Média = (a₁ + a₂ + ... + aₙ) ÷ n</div>
                        </div>
                        
                        <div class="stat-type">
                            <h5>Mediana</h5>
                            <p>Valor que fica no meio quando os dados estão ordenados</p>
                        </div>
                        
                        <div class="stat-type">
                            <h5>Moda</h5>
                            <p>Valor que aparece com maior frequência</p>
                        </div>
                    </div>
                    
                    <div class="stats-example">
                        <h4>Exemplo Prático:</h4>
                        <p>Notas de um aluno: 7, 8, 6, 9, 7, 8, 10</p>
                        <p><strong>Média:</strong> (7+8+6+9+7+8+10) ÷ 7 = 55 ÷ 7 = 7,86</p>
                        <p><strong>Mediana:</strong> 6, 7, 7, 8, 8, 9, 10 → 8</p>
                        <p><strong>Moda:</strong> 7 e 8 (aparecem 2 vezes cada)</p>
                    </div>
                `,
                quiz: {
                    question: "Em um conjunto {2, 4, 4, 6, 8}, qual é a mediana?",
                    options: ["4", "4.8", "6", "5"],
                    correct: 0,
                    explanation: "Os dados já estão ordenados: 2, 4, 4, 6, 8. A mediana é o valor central, que é 4."
                }
            }
        ]
    },
    desafios: {
        title: "Desafios Matemáticos",
        lessons: [
            {
                id: 1,
                title: "Problemas Lógicos",
                content: `
                    <h3>Pensamento Lógico-Matemático</h3>
                    <p>Desenvolva seu raciocínio com problemas que exigem criatividade e lógica.</p>
                    
                    <div class="challenge-problem">
                        <h4>🧩 Desafio 1: O Problema das Idades</h4>
                        <p>Ana tem o dobro da idade de Bruno. Em 5 anos, a soma das idades deles será 35 anos. Quantos anos cada um tem hoje?</p>
                        
                        <div class="solution-steps">
                            <h5>Resolução:</h5>
                            <ol>
                                <li>Bruno tem x anos, Ana tem 2x anos</li>
                                <li>Em 5 anos: Bruno terá (x+5) e Ana terá (2x+5)</li>
                                <li>Equação: (x+5) + (2x+5) = 35</li>
                                <li>3x + 10 = 35</li>
                                <li>3x = 25, x = 8,33...</li>
                                <li>Bruno: 8 anos, Ana: 16 anos</li>
                            </ol>
                        </div>
                    </div>
                    
                    <div class="challenge-problem">
                        <h4>🎯 Desafio 2: Padrões Numéricos</h4>
                        <p>Qual é o próximo número na sequência: 2, 6, 12, 20, 30, ?</p>
                        
                        <div class="pattern-analysis">
                            <p>Diferenças: 4, 6, 8, 10, ...</p>
                            <p>Padrão: +4, +6, +8, +10, +12</p>
                            <p>Resposta: 30 + 12 = 42</p>
                        </div>
                    </div>
                    
                    <div class="challenge-problem">
                        <h4>🏆 Desafio 3: Problema Geométrico</h4>
                        <p>Um quadrado tem perímetro 20 cm. Qual é a área do círculo inscrito neste quadrado?</p>
                        
                        <div class="geometry-solution">
                            <p>Lado do quadrado: 20 ÷ 4 = 5 cm</p>
                            <p>Raio do círculo inscrito: 5 ÷ 2 = 2,5 cm</p>
                            <p>Área do círculo: π × (2,5)² = 6,25π cm²</p>
                        </div>
                    </div>
                `,
                quiz: {
                    question: "Na sequência 1, 4, 9, 16, 25, ..., qual é o 7º termo?",
                    options: ["36", "42", "49", "56"],
                    correct: 2,
                    explanation: "Esta é a sequência dos quadrados perfeitos: 1², 2², 3², 4², 5², 6², 7² = 49."
                }
            }
        ]
    }
};

// Variáveis do jogo da tabuada
let tabuadaGame = {
    score: 0,
    correct: 0,
    streak: 0,
    currentQuestion: null,
    isActive: false
};

// Inicialização da página de Matemática
document.addEventListener('DOMContentLoaded', function() {
    updateUserInfo();
    initializeCalculator();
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

// Funções da Calculadora
function initializeCalculator() {
    document.getElementById('calc-display').value = '0';
}

function appendToDisplay(value) {
    const display = document.getElementById('calc-display');
    if (display.value === '0' && value !== '.') {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearCalculator() {
    document.getElementById('calc-display').value = '0';
}

function deleteLast() {
    const display = document.getElementById('calc-display');
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = '0';
    }
}

function calculate() {
    const display = document.getElementById('calc-display');
    try {
        // Substitui símbolos visuais por operadores JavaScript
        let expression = display.value
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/−/g, '-');
        
        const result = eval(expression);
        display.value = result;
        
        // Adiciona pontos por usar a calculadora
        if (typeof gameSystem !== 'undefined') {
            gameSystem.addPoints('matematica', 5);
        }
    } catch (error) {
        display.value = 'Erro';
        setTimeout(() => {
            display.value = '0';
        }, 1500);
    }
}

// Funções do Jogo da Tabuada
function startTabuadaGame() {
    tabuadaGame.isActive = true;
    tabuadaGame.score = 0;
    tabuadaGame.correct = 0;
    tabuadaGame.streak = 0;
    
    updateTabuadaStats();
    generateTabuadaQuestion();
    
    document.getElementById('tabuada-answer').style.display = 'block';
    document.querySelector('.check-btn').style.display = 'block';
}

function generateTabuadaQuestion() {
    const num1 = Math.floor(Math.random() * 12) + 1;
    const num2 = Math.floor(Math.random() * 12) + 1;
    
    tabuadaGame.currentQuestion = {
        num1: num1,
        num2: num2,
        answer: num1 * num2
    };
    
    document.getElementById('tabuada-question').textContent = `${num1} × ${num2} = ?`;
    document.getElementById('tabuada-answer').value = '';
    document.getElementById('tabuada-answer').focus();
}

function checkTabuadaAnswer() {
    if (!tabuadaGame.isActive || !tabuadaGame.currentQuestion) return;
    
    const userAnswer = parseInt(document.getElementById('tabuada-answer').value);
    const correctAnswer = tabuadaGame.currentQuestion.answer;
    
    if (userAnswer === correctAnswer) {
        tabuadaGame.correct++;
        tabuadaGame.streak++;
        tabuadaGame.score += 10 + (tabuadaGame.streak * 2); // Bonus por streak
        
        showTabuadaFeedback('Correto! 🎉', 'correct');
        
        // Adiciona pontos no sistema principal
        if (typeof gameSystem !== 'undefined') {
            gameSystem.addPoints('matematica', 15);
            
            // Badge especial para streak
            if (tabuadaGame.streak >= 10) {
                gameSystem.unlockBadge('matematica-mestre');
            }
        }
    } else {
        tabuadaGame.streak = 0;
        showTabuadaFeedback(`Incorreto. A resposta é ${correctAnswer}`, 'incorrect');
    }
    
    updateTabuadaStats();
    
    setTimeout(() => {
        generateTabuadaQuestion();
    }, 1500);
}

function showTabuadaFeedback(message, type) {
    const questionArea = document.getElementById('tabuada-question');
    const originalText = questionArea.textContent;
    
    questionArea.textContent = message;
    questionArea.className = `math-question ${type}`;
    
    setTimeout(() => {
        questionArea.textContent = originalText;
        questionArea.className = 'math-question';
    }, 1500);
}

function updateTabuadaStats() {
    document.getElementById('tabuada-score').textContent = tabuadaGame.score;
    document.getElementById('tabuada-correct').textContent = tabuadaGame.correct;
    document.getElementById('tabuada-streak').textContent = tabuadaGame.streak;
}

// Event listener para Enter na resposta
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && document.getElementById('tabuada-answer') === document.activeElement) {
        checkTabuadaAnswer();
    }
});

// Funções das Lições
function startMathLesson(category) {
    const modal = document.getElementById('lesson-modal');
    const content = document.getElementById('lesson-content');
    const lessons = matematicaContent[category];
    
    if (!lessons) return;
    
    content.innerHTML = `
        <h2>${lessons.title}</h2>
        <div class="lessons-list">
            ${lessons.lessons.map(lesson => `
                <div class="lesson-item" onclick="openMathLesson('${category}', ${lesson.id})">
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
    
    modal.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}

function openMathLesson(category, lessonId) {
    const lesson = matematicaContent[category].lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    const content = document.getElementById('lesson-content');
    content.innerHTML = `
        <div class="lesson-header">
            <button class="back-button" onclick="startMathLesson('${category}')">
                <i class="fas fa-arrow-left"></i> Voltar
            </button>
            <h2>${lesson.title}</h2>
        </div>
        
        <div class="lesson-body">
            ${lesson.content}
            
            <div class="lesson-actions">
                <button class="quiz-button" onclick="startMathQuiz('${category}', ${lessonId})">
                    <i class="fas fa-question-circle"></i> Fazer Quiz
                </button>
            </div>
        </div>
    `;
}

function startMathQuiz(category, lessonId) {
    const lesson = matematicaContent[category].lessons.find(l => l.id === lessonId);
    if (!lesson || !lesson.quiz) return;
    
    const content = document.getElementById('lesson-content');
    content.innerHTML = `
        <div class="lesson-header">
            <button class="back-button" onclick="openMathLesson('${category}', ${lessonId})">
                <i class="fas fa-arrow-left"></i> Voltar
            </button>
            <h2>Quiz - ${lesson.title}</h2>
        </div>
        
        <div class="quiz-container">
            <div class="question">
                <h4>${lesson.quiz.question}</h4>
                <ul class="options">
                    ${lesson.quiz.options.map((option, index) => `
                        <li onclick="selectMathOption(this, ${index})" data-index="${index}">
                            ${option}
                        </li>
                    `).join('')}
                </ul>
            </div>
            <button class="quiz-button" onclick="submitMathQuiz('${category}', ${lessonId})">
                <i class="fas fa-check"></i> Enviar Resposta
            </button>
        </div>
    `;
}

function selectMathOption(element, index) {
    element.parentElement.querySelectorAll('li').forEach(li => li.classList.remove('selected'));
    element.classList.add('selected');
    element.parentElement.dataset.selected = index;
}

function submitMathQuiz(category, lessonId) {
    const lesson = matematicaContent[category].lessons.find(l => l.id === lessonId);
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
        gameSystem.addPoints('matematica', points);
        if (isCorrect) {
            gameSystem.unlockBadge('matematica-iniciante');
        }
    }
    
    // Atualizar localStorage diretamente
    const userData = JSON.parse(localStorage.getItem('eduGameUserData') || '{}');
    userData.totalPoints = (userData.totalPoints || 0) + points;
    userData.subjectPoints = userData.subjectPoints || {};
    userData.subjectPoints.matematica = (userData.subjectPoints.matematica || 0) + points;
    localStorage.setItem('eduGameUserData', JSON.stringify(userData));
    
    updateUserInfo();
    
    const content = document.getElementById('lesson-content');
    content.innerHTML = `
        <div class="quiz-result ${isCorrect ? 'correct' : 'incorrect'}">
            <div class="result-icon">
                ${isCorrect ? '🎉' : '❌'}
            </div>
            <h2>${isCorrect ? 'Correto!' : 'Incorreto'}</h2>
            <p>${isCorrect ? 'Parabéns! Você dominou este conceito.' : 'Continue estudando, você vai conseguir!'}</p>
            ${lesson.quiz.explanation ? `<div class="explanation"><strong>Explicação:</strong> ${lesson.quiz.explanation}</div>` : ''}
            <div class="points-earned">
                <i class="fas fa-star"></i>
                <span>+${points} pontos</span>
            </div>
            <div class="result-actions">
                <button class="quiz-button" onclick="openMathLesson('${category}', ${lessonId})">
                    <i class="fas fa-book"></i> Rever Lição
                </button>
                <button class="quiz-button" onclick="startMathLesson('${category}')">
                    <i class="fas fa-list"></i> Outras Lições
                </button>
            </div>
        </div>
    `;
}

// Adicionar estilos específicos para matemática
const mathStyles = document.createElement('style');
mathStyles.textContent = `
    /* Calculadora */
    .math-calculator {
        background: white;
        border-radius: 20px;
        padding: 30px;
        margin-bottom: 40px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }
    
    .math-calculator h2 {
        text-align: center;
        color: #3498db;
        margin-bottom: 20px;
    }
    
    .calculator {
        max-width: 300px;
        margin: 0 auto;
        background: #2c3e50;
        border-radius: 15px;
        padding: 20px;
    }
    
    .calculator-display {
        margin-bottom: 15px;
    }
    
    .calculator-display input {
        width: 100%;
        height: 60px;
        font-size: 1.5rem;
        text-align: right;
        border: none;
        border-radius: 10px;
        padding: 0 15px;
        background: #34495e;
        color: white;
    }
    
    .calculator-buttons {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
    }
    
    .calc-btn {
        height: 50px;
        border: none;
        border-radius: 10px;
        font-size: 1.2rem;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.2s ease;
        background: #7f8c8d;
        color: white;
    }
    
    .calc-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    }
    
    .calc-operator {
        background: #e67e22 !important;
    }
    
    .calc-clear {
        background: #e74c3c !important;
    }
    
    .calc-delete {
        background: #8e44ad !important;
    }
    
    .calc-equals {
        background: #27ae60 !important;
        grid-row: span 2;
    }
    
    .calc-zero {
        grid-column: span 2;
    }
    
    /* Jogo da Tabuada */
    .math-game {
        background: white;
        border-radius: 20px;
        padding: 30px;
        margin-top: 40px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }
    
    .math-game h2 {
        text-align: center;
        color: #3498db;
        margin-bottom: 20px;
    }
    
    .tabuada-game {
        max-width: 500px;
        margin: 0 auto;
    }
    
    .game-stats {
        display: flex;
        justify-content: space-around;
        margin-bottom: 30px;
        padding: 20px;
        background: #f8f9fa;
        border-radius: 15px;
    }
    
    .stat {
        text-align: center;
    }
    
    .stat-label {
        display: block;
        font-size: 0.9rem;
        color: #666;
        margin-bottom: 5px;
    }
    
    .stat span:last-child {
        font-size: 1.5rem;
        font-weight: bold;
        color: #3498db;
    }
    
    .question-area {
        text-align: center;
    }
    
    .math-question {
        font-size: 2rem;
        font-weight: bold;
        margin-bottom: 20px;
        min-height: 60px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        padding: 20px;
        background: #ecf0f1;
    }
    
    .math-question.correct {
        background: #d4edda;
        color: #155724;
    }
    
    .math-question.incorrect {
        background: #f8d7da;
        color: #721c24;
    }
    
    .math-input {
        width: 200px;
        height: 50px;
        font-size: 1.5rem;
        text-align: center;
        border: 2px solid #3498db;
        border-radius: 10px;
        margin-bottom: 20px;
    }
    
    .game-buttons {
        display: flex;
        gap: 15px;
        justify-content: center;
    }
    
    .game-btn {
        padding: 12px 25px;
        border: none;
        border-radius: 25px;
        font-weight: bold;
        cursor: pointer;
        transition: transform 0.3s ease;
    }
    
    .start-btn {
        background: #27ae60;
        color: white;
    }
    
    .check-btn {
        background: #3498db;
        color: white;
    }
    
    .game-btn:hover {
        transform: translateY(-2px);
    }
    
    /* Lições específicas de matemática */
    .math-example {
        background: #e8f4fd;
        border-left: 4px solid #3498db;
        padding: 20px;
        margin: 20px 0;
        border-radius: 0 10px 10px 0;
    }
    
    .big-math {
        font-size: 1.8rem;
        font-weight: bold;
        text-align: center;
        color: #2980b9;
        margin: 15px 0;
    }
    
    .fraction-visual {
        background: #f8f9fa;
        padding: 30px;
        border-radius: 15px;
        margin: 20px 0;
        text-align: center;
    }
    
    .fraction-display {
        display: inline-block;
        text-align: center;
        font-size: 3rem;
        font-weight: bold;
        margin: 20px;
    }
    
    .numerator {
        color: #e74c3c;
    }
    
    .fraction-line {
        border-top: 3px solid #333;
        margin: 5px 0;
    }
    
    .denominator {
        color: #3498db;
    }
    
    .fraction-explanation {
        text-align: left;
        margin-top: 20px;
    }
    
    .algebra-examples {
        background: #f1c40f;
        background: linear-gradient(135deg, #f39c12, #e67e22);
        color: white;
        padding: 20px;
        border-radius: 15px;
        margin: 20px 0;
    }
    
    .expression-list {
        list-style: none;
        padding: 0;
    }
    
    .expression-list li {
        padding: 10px 0;
        font-size: 1.1rem;
    }
    
    .expression {
        background: rgba(255, 255, 255, 0.2);
        padding: 5px 10px;
        border-radius: 5px;
        font-family: 'Courier New', monospace;
        font-weight: bold;
    }
    
    .geometry-shapes {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        margin: 20px 0;
    }
    
    .shape-item {
        background: white;
        padding: 20px;
        border-radius: 15px;
        text-align: center;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    
    .shape-visual {
        width: 80px;
        height: 80px;
        margin: 0 auto 15px;
    }
    
    .triangle {
        width: 0;
        height: 0;
        border-left: 40px solid transparent;
        border-right: 40px solid transparent;
        border-bottom: 70px solid #e74c3c;
    }
    
    .square {
        background: #3498db;
        border-radius: 10px;
    }
    
    .circle {
        background: #27ae60;
        border-radius: 50%;
    }
    
    .area-formulas {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin: 20px 0;
    }
    
    .formula {
        background: #ecf0f1;
        padding: 15px;
        border-radius: 10px;
        font-family: 'Courier New', monospace;
    }
    
    .challenge-problem {
        background: linear-gradient(135deg, #9b59b6, #8e44ad);
        color: white;
        padding: 25px;
        border-radius: 15px;
        margin: 20px 0;
    }
    
    .solution-steps {
        background: rgba(255, 255, 255, 0.1);
        padding: 15px;
        border-radius: 10px;
        margin-top: 15px;
    }
    
    .special-card {
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
    }
    
    .special-card .lesson-icon {
        background: rgba(255, 255, 255, 0.2);
    }
    
    .special-button {
        background: linear-gradient(45deg, #ff6b6b, #ee5a24) !important;
    }
    
    @media (max-width: 768px) {
        .calculator-buttons {
            gap: 5px;
        }
        
        .calc-btn {
            height: 45px;
            font-size: 1rem;
        }
        
        .game-stats {
            flex-direction: column;
            gap: 10px;
        }
        
        .math-input {
            width: 150px;
        }
    }
`;

document.head.appendChild(mathStyles);