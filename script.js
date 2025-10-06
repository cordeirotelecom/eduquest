// Sistema de Gamificação EduGame
class GameSystem {
    constructor() {
        this.userData = this.loadUserData();
        this.subjects = {
            portugues: { name: 'Português', color: '#e74c3c' },
            matematica: { name: 'Matemática', color: '#3498db' },
            historia: { name: 'História', color: '#f39c12' },
            geografia: { name: 'Geografia', color: '#27ae60' }
        };
        this.badges = this.initializeBadges();
        this.levels = this.initializeLevels();
        this.ranking = this.loadRanking();
        this.init();
    }

    initializeLevels() {
        return [
            { level: 1, minPoints: 0, name: 'Iniciante', icon: '🌱' },
            { level: 2, minPoints: 100, name: 'Explorador', icon: '🔍' },
            { level: 3, minPoints: 250, name: 'Estudioso', icon: '📚' },
            { level: 4, minPoints: 500, name: 'Especialista', icon: '🎓' },
            { level: 5, minPoints: 1000, name: 'Mestre', icon: '👑' },
            { level: 6, minPoints: 2000, name: 'Lendário', icon: '⭐' }
        ];
    }

    initializeBadges() {
        return [
            {
                id: 'primeiro-login',
                name: 'Primeira Vez',
                description: 'Fez seu primeiro login no sistema',
                icon: '🎯',
                color: '#3498db',
                unlocked: false,
                points: 10
            },
            {
                id: 'portugues-iniciante',
                name: 'Aprendiz de Português',
                description: 'Completou primeira atividade de Português',
                icon: '📖',
                color: '#e74c3c',
                unlocked: false,
                points: 25
            },
            {
                id: 'matematica-iniciante',
                name: 'Calculador',
                description: 'Completou primeira atividade de Matemática',
                icon: '🔢',
                color: '#3498db',
                unlocked: false,
                points: 25
            },
            {
                id: 'historia-iniciante',
                name: 'Explorador do Passado',
                description: 'Completou primeira atividade de História',
                icon: '🏛️',
                color: '#f39c12',
                unlocked: false,
                points: 25
            },
            {
                id: 'geografia-iniciante',
                name: 'Navegador',
                description: 'Completou primeira atividade de Geografia',
                icon: '🌍',
                color: '#27ae60',
                unlocked: false,
                points: 25
            },
            {
                id: 'quiz-master',
                name: 'Mestre dos Quizzes',
                description: 'Acertou 10 quizzes seguidos',
                icon: '🧠',
                color: '#9b59b6',
                unlocked: false,
                points: 100
            },
            {
                id: 'dedicado',
                name: 'Estudante Dedicado',
                description: 'Completou atividades por 7 dias seguidos',
                icon: '💪',
                color: '#e67e22',
                unlocked: false,
                points: 150
            },
            {
                id: 'poliglota',
                name: 'Polímata',
                description: 'Completou atividades em todas as matérias',
                icon: '🎨',
                color: '#34495e',
                unlocked: false,
                points: 200
            }
        ];
    }

    loadUserData() {
        const defaultData = {
            name: 'Estudante',
            totalPoints: 0,
            level: 1,
            subjectPoints: {
                portugues: 0,
                matematica: 0,
                historia: 0,
                geografia: 0
            },
            subjectProgress: {
                portugues: 0,
                matematica: 0,
                historia: 0,
                geografia: 0
            },
            unlockedBadges: [],
            streakDays: 0,
            quizStreak: 0,
            completedActivities: []
        };

        const savedData = localStorage.getItem('eduGameUserData');
        return savedData ? { ...defaultData, ...JSON.parse(savedData) } : defaultData;
    }

    saveUserData() {
        localStorage.setItem('eduGameUserData', JSON.stringify(this.userData));
    }

    loadRanking() {
        const defaultRanking = [
            { name: 'Ana Silva', points: 1250, level: 5 },
            { name: 'Carlos Santos', points: 980, level: 4 },
            { name: 'Maria Oliveira', points: 750, level: 4 },
            { name: 'João Costa', points: 650, level: 3 },
            { name: 'Luana Ferreira', points: 520, level: 3 }
        ];

        const savedRanking = localStorage.getItem('eduGameRanking');
        let ranking = savedRanking ? JSON.parse(savedRanking) : defaultRanking;
        
        // Adiciona usuário atual se não estiver no ranking
        const userExists = ranking.find(user => user.name === this.userData.name);
        if (!userExists && this.userData.totalPoints > 0) {
            ranking.push({
                name: this.userData.name,
                points: this.userData.totalPoints,
                level: this.userData.level
            });
        }

        return ranking.sort((a, b) => b.points - a.points);
    }

    saveRanking() {
        localStorage.setItem('eduGameRanking', JSON.stringify(this.ranking));
    }

    init() {
        this.updateUI();
        this.renderBadges();
        this.renderRanking();
        this.unlockBadge('primeiro-login');
    }

    addPoints(subject, points) {
        this.userData.totalPoints += points;
        this.userData.subjectPoints[subject] += points;
        
        this.checkLevelUp();
        this.updateProgress(subject);
        this.saveUserData();
        this.updateUI();
        
        this.showPointsNotification(points);
    }

    checkLevelUp() {
        const currentLevel = this.getCurrentLevel();
        if (currentLevel.level > this.userData.level) {
            this.userData.level = currentLevel.level;
            this.showLevelUpNotification(currentLevel);
        }
    }

    getCurrentLevel() {
        let currentLevel = this.levels[0];
        for (let level of this.levels) {
            if (this.userData.totalPoints >= level.minPoints) {
                currentLevel = level;
            }
        }
        return currentLevel;
    }

    updateProgress(subject) {
        const points = this.userData.subjectPoints[subject];
        const progress = Math.min((points / 200) * 100, 100); // 200 pontos = 100% progresso
        this.userData.subjectProgress[subject] = progress;
        
        const progressBar = document.getElementById(`${subject}-progress`);
        const progressText = progressBar.parentElement.querySelector('.progress-text');
        
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
            progressText.textContent = `${Math.round(progress)}% completo`;
        }
    }

    unlockBadge(badgeId) {
        if (this.userData.unlockedBadges.includes(badgeId)) return;
        
        const badge = this.badges.find(b => b.id === badgeId);
        if (badge) {
            this.userData.unlockedBadges.push(badgeId);
            badge.unlocked = true;
            this.userData.totalPoints += badge.points;
            this.saveUserData();
            this.showBadgeNotification(badge);
            this.renderBadges();
            this.updateUI();
        }
    }

    updateUI() {
        // Atualizar pontos totais
        const totalScoreElement = document.getElementById('total-score');
        if (totalScoreElement) {
            totalScoreElement.textContent = this.userData.totalPoints;
        }

        // Atualizar nível
        const userLevelElement = document.getElementById('user-level');
        if (userLevelElement) {
            const currentLevel = this.getCurrentLevel();
            userLevelElement.textContent = `${currentLevel.icon} Nível ${currentLevel.level} - ${currentLevel.name}`;
        }

        // Atualizar pontos por matéria
        Object.keys(this.subjects).forEach(subject => {
            const pointsElement = document.getElementById(`${subject}-points`);
            if (pointsElement) {
                pointsElement.textContent = this.userData.subjectPoints[subject];
            }
            this.updateProgress(subject);
        });
    }

    renderBadges() {
        const badgesContainer = document.getElementById('badges-container');
        if (!badgesContainer) return;

        badgesContainer.innerHTML = '';
        
        this.badges.forEach(badge => {
            const badgeElement = document.createElement('div');
            badgeElement.className = `badge ${badge.unlocked ? 'unlocked' : 'locked'}`;
            badgeElement.innerHTML = `
                <div class="badge-icon" style="color: ${badge.color}">
                    ${badge.icon}
                </div>
                <h4>${badge.name}</h4>
                <p>${badge.description}</p>
                <small>${badge.points} pontos</small>
            `;
            badgesContainer.appendChild(badgeElement);
        });
    }

    renderRanking() {
        const rankingTbody = document.getElementById('ranking-tbody');
        if (!rankingTbody) return;

        // Atualizar ranking com dados do usuário atual
        this.updateRankingWithCurrentUser();
        
        rankingTbody.innerHTML = '';
        
        this.ranking.forEach((user, index) => {
            const row = document.createElement('tr');
            const position = index + 1;
            row.innerHTML = `
                <td class="rank-position rank-${position <= 3 ? position : ''}">${position}°</td>
                <td>${user.name}${user.name === this.userData.name ? ' (Você)' : ''}</td>
                <td>${user.points} pontos</td>
                <td>Nível ${user.level}</td>
            `;
            rankingTbody.appendChild(row);
        });
    }

    updateRankingWithCurrentUser() {
        // Remove usuário atual do ranking se existir
        this.ranking = this.ranking.filter(user => user.name !== this.userData.name);
        
        // Adiciona usuário atual
        if (this.userData.totalPoints > 0) {
            this.ranking.push({
                name: this.userData.name,
                points: this.userData.totalPoints,
                level: this.userData.level
            });
        }
        
        // Reordena
        this.ranking.sort((a, b) => b.points - a.points);
        this.saveRanking();
    }

    showPointsNotification(points) {
        const notification = document.createElement('div');
        notification.className = 'points-notification';
        notification.innerHTML = `+${points} pontos! 🌟`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(45deg, #f39c12, #e67e22);
            color: white;
            padding: 15px 25px;
            border-radius: 25px;
            font-weight: bold;
            z-index: 10000;
            animation: slideInRight 0.5s ease, fadeOut 0.5s ease 2.5s forwards;
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }

    showLevelUpNotification(level) {
        const notification = document.createElement('div');
        notification.className = 'level-notification';
        notification.innerHTML = `
            <div style="font-size: 2rem; margin-bottom: 10px;">${level.icon}</div>
            <div>Parabéns! Você subiu para</div>
            <div style="font-size: 1.2rem; font-weight: bold;">Nível ${level.level} - ${level.name}</div>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            padding: 30px;
            border-radius: 20px;
            text-align: center;
            z-index: 10000;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            animation: zoomIn 0.5s ease, fadeOut 0.5s ease 3.5s forwards;
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 4000);
    }

    showBadgeNotification(badge) {
        const notification = document.createElement('div');
        notification.className = 'badge-notification';
        notification.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 15px; color: ${badge.color}">${badge.icon}</div>
            <div style="font-size: 1.2rem; font-weight: bold; margin-bottom: 5px;">Badge Desbloqueada!</div>
            <div style="font-size: 1.1rem; margin-bottom: 5px;">${badge.name}</div>
            <div style="opacity: 0.8;">${badge.description}</div>
            <div style="color: #f39c12; font-weight: bold; margin-top: 10px;">+${badge.points} pontos</div>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            right: 20px;
            transform: translateY(-50%);
            background: white;
            color: #333;
            padding: 25px;
            border-radius: 15px;
            text-align: center;
            z-index: 10000;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
            border: 3px solid ${badge.color};
            animation: slideInRight 0.5s ease, fadeOut 0.5s ease 3.5s forwards;
            max-width: 300px;
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 4000);
    }
}

// Conteúdo das Matérias
const subjectContent = {
    portugues: {
        title: 'Português',
        lessons: [
            {
                id: 1,
                title: 'Gramática Básica',
                content: 'A gramática é o conjunto de regras que governam uma língua...',
                quiz: {
                    question: 'Qual é o sujeito da frase: "O gato subiu no telhado"?',
                    options: ['O gato', 'subiu', 'no telhado', 'telhado'],
                    correct: 0
                }
            },
            {
                id: 2,
                title: 'Interpretação de Texto',
                content: 'A interpretação de texto é fundamental para compreender...',
                quiz: {
                    question: 'O que significa "interpretar" um texto?',
                    options: ['Ler rapidamente', 'Decorar o texto', 'Compreender o significado', 'Copiar o texto'],
                    correct: 2
                }
            }
        ]
    },
    matematica: {
        title: 'Matemática',
        lessons: [
            {
                id: 1,
                title: 'Operações Básicas',
                content: 'As quatro operações fundamentais são: adição, subtração, multiplicação e divisão...',
                quiz: {
                    question: 'Quanto é 15 + 23?',
                    options: ['38', '37', '39', '36'],
                    correct: 0
                }
            },
            {
                id: 2,
                title: 'Frações',
                content: 'Uma fração representa uma ou mais partes iguais de um todo...',
                quiz: {
                    question: 'Qual fração representa metade?',
                    options: ['1/3', '1/2', '2/3', '1/4'],
                    correct: 1
                }
            }
        ]
    },
    historia: {
        title: 'História',
        lessons: [
            {
                id: 1,
                title: 'Brasil Colônia',
                content: 'O período colonial brasileiro começou em 1500 com a chegada dos portugueses...',
                quiz: {
                    question: 'Em que ano o Brasil foi descoberto?',
                    options: ['1498', '1500', '1502', '1499'],
                    correct: 1
                }
            },
            {
                id: 2,
                title: 'Independência do Brasil',
                content: 'A independência do Brasil foi proclamada em 7 de setembro de 1822...',
                quiz: {
                    question: 'Quem proclamou a independência do Brasil?',
                    options: ['Dom Pedro I', 'Dom Pedro II', 'Tiradentes', 'José Bonifácio'],
                    correct: 0
                }
            }
        ]
    },
    geografia: {
        title: 'Geografia',
        lessons: [
            {
                id: 1,
                title: 'Continentes e Oceanos',
                content: 'O planeta Terra possui 6 continentes e 5 oceanos...',
                quiz: {
                    question: 'Quantos continentes existem?',
                    options: ['5', '6', '7', '8'],
                    correct: 1
                }
            },
            {
                id: 2,
                title: 'Brasil - Regiões',
                content: 'O Brasil é dividido em 5 regiões: Norte, Nordeste, Centro-Oeste, Sudeste e Sul...',
                quiz: {
                    question: 'Qual é a maior região do Brasil?',
                    options: ['Norte', 'Nordeste', 'Sudeste', 'Sul'],
                    correct: 0
                }
            }
        ]
    }
};

// Inicialização do sistema
let gameSystem;

document.addEventListener('DOMContentLoaded', function() {
    gameSystem = new GameSystem();
    
    // Adicionar animações CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes fadeOut {
            to { opacity: 0; transform: translateX(100%); }
        }
        
        @keyframes zoomIn {
            from { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
            to { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
});

// Funções globais
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

function openSubject(subject) {
    const modal = createSubjectModal(subject);
    document.body.appendChild(modal);
    modal.style.display = 'block';
}

function createSubjectModal(subject) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>${subjectContent[subject].title}</h2>
            <div id="lessons-container">
                ${subjectContent[subject].lessons.map(lesson => `
                    <div class="lesson" data-lesson="${lesson.id}">
                        <h3>${lesson.title}</h3>
                        <p>${lesson.content}</p>
                        <button class="quiz-button" onclick="startQuiz('${subject}', ${lesson.id})">
                            Fazer Quiz
                        </button>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    modal.querySelector('.close').onclick = function() {
        modal.remove();
    };
    
    modal.onclick = function(event) {
        if (event.target === modal) {
            modal.remove();
        }
    };
    
    return modal;
}

function startQuiz(subject, lessonId) {
    const lesson = subjectContent[subject].lessons.find(l => l.id === lessonId);
    const quizModal = document.createElement('div');
    quizModal.className = 'modal';
    quizModal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>Quiz - ${lesson.title}</h2>
            <div class="quiz-container">
                <div class="question">
                    <h4>${lesson.quiz.question}</h4>
                    <ul class="options">
                        ${lesson.quiz.options.map((option, index) => `
                            <li onclick="selectOption(this, ${index})" data-index="${index}">
                                ${option}
                            </li>
                        `).join('')}
                    </ul>
                </div>
                <button class="quiz-button" onclick="submitQuiz('${subject}', ${lessonId}, ${lesson.quiz.correct})">
                    Enviar Resposta
                </button>
            </div>
        </div>
    `;
    
    quizModal.querySelector('.close').onclick = function() {
        quizModal.remove();
    };
    
    document.body.appendChild(quizModal);
    quizModal.style.display = 'block';
}

function selectOption(element, index) {
    // Remove seleção anterior
    element.parentElement.querySelectorAll('li').forEach(li => li.classList.remove('selected'));
    // Adiciona seleção atual
    element.classList.add('selected');
    element.parentElement.dataset.selected = index;
}

function submitQuiz(subject, lessonId, correctAnswer) {
    const selectedElement = document.querySelector('.options');
    const selected = parseInt(selectedElement.dataset.selected);
    
    if (selected === undefined) {
        alert('Por favor, selecione uma resposta!');
        return;
    }
    
    const isCorrect = selected === correctAnswer;
    const points = isCorrect ? 50 : 10;
    
    gameSystem.addPoints(subject, points);
    
    // Verificar badges
    if (isCorrect) {
        gameSystem.unlockBadge(`${subject}-iniciante`);
        gameSystem.userData.quizStreak++;
        
        if (gameSystem.userData.quizStreak >= 10) {
            gameSystem.unlockBadge('quiz-master');
        }
    } else {
        gameSystem.userData.quizStreak = 0;
    }
    
    // Verificar se completou atividades em todas as matérias
    const completedSubjects = Object.keys(gameSystem.subjects).filter(subj => 
        gameSystem.userData.subjectPoints[subj] > 0
    );
    
    if (completedSubjects.length === 4) {
        gameSystem.unlockBadge('poliglota');
    }
    
    gameSystem.saveUserData();
    gameSystem.renderRanking();
    
    const resultModal = document.createElement('div');
    resultModal.className = 'modal';
    resultModal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <h2>${isCorrect ? '🎉 Correto!' : '❌ Incorreto'}</h2>
            <p>${isCorrect ? 'Parabéns! Você acertou.' : 'Não foi dessa vez, mas continue tentando!'}</p>
            <p>Você ganhou <strong>${points} pontos</strong>!</p>
            <button class="quiz-button" onclick="this.parentElement.parentElement.remove()">
                Continuar
            </button>
        </div>
    `;
    
    resultModal.querySelector('.close').onclick = function() {
        resultModal.remove();
    };
    
    // Remove o modal do quiz anterior
    document.querySelectorAll('.modal').forEach(modal => modal.remove());
    
    document.body.appendChild(resultModal);
    resultModal.style.display = 'block';
}