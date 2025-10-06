// ========================================
// EDUQUEST - SISTEMA DE JOGO PRINCIPAL
// ========================================

// Estado global do jogo
const gameState = {
    player: {
        name: 'Herói',
        career: 'polymath',
        character: {
            skin: 'light',
            hair: 'short',
            shirt: 'blue',
            accessory: 'none'
        },
        x: 100,
        y: 500,
        vx: 0,
        vy: 0,
        width: 50,
        height: 70,
        isJumping: false,
        direction: 1,
        walkCycle: 0
    },
    currentSubject: 'portugues',
    level: 1,
    xp: 0,
    maxXP: 100,
    score: 0,
    achievements: 0,
    questionsAnswered: 0,
    correctAnswers: 0,
    currentQuestionIndex: 0,
    gameStarted: false,
    paused: false
};

// Constantes físicas
const GRAVITY = 0.8;
const JUMP_POWER = -15;
const MOVE_SPEED = 5;
const GROUND_Y = 600;

// Canvas e contexto
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

// Canvas do NPC
const npcCanvas = document.getElementById('npc-canvas');
const npcCtx = npcCanvas.getContext('2d');

// Carregar dados salvos
function loadGameState() {
    const saved = localStorage.getItem('eduquest_gamestate');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            gameState.player.name = data.character?.name || 'Herói';
            gameState.player.career = data.career || 'polymath';
            gameState.player.character = data.character || gameState.player.character;
            
            updateHUD();
        } catch (e) {
            console.log('Erro ao carregar dados salvos');
        }
    }
}

// Atualizar HUD
function updateHUD() {
    document.getElementById('player-name').textContent = gameState.player.name;
    document.getElementById('player-career').textContent = getCareerName(gameState.player.career);
    document.getElementById('player-level').textContent = gameState.level;
    document.getElementById('player-score').textContent = gameState.score;
    document.getElementById('player-achievements').textContent = `${gameState.achievements}/50`;
    document.getElementById('current-xp').textContent = gameState.xp;
    document.getElementById('max-xp').textContent = gameState.maxXP;
    
    const xpPercent = (gameState.xp / gameState.maxXP) * 100;
    document.getElementById('xp-fill').style.width = xpPercent + '%';
}

// Nome da carreira
function getCareerName(career) {
    const names = {
        engineer: '⚙️ Engenheiro(a)',
        writer: '✍️ Escritor(a)',
        geographer: '🌍 Geógrafo(a)',
        historian: '📜 Historiador(a)',
        scientist: '🔬 Cientista',
        polymath: '🎓 Polímata'
    };
    return names[career] || '🎓 Estudante';
}

// Sistema de XP e Nível
function addXP(amount) {
    gameState.xp += amount;
    
    if (gameState.xp >= gameState.maxXP) {
        levelUp();
    }
    
    updateHUD();
}

function levelUp() {
    gameState.level++;
    gameState.xp = gameState.xp - gameState.maxXP;
    gameState.maxXP = Math.floor(gameState.maxXP * 1.5);
    
    showAchievement('🎊 Subiu de Nível!', `Agora você é nível ${gameState.level}!`);
    updateHUD();
}

// Adicionar pontos
function addScore(points) {
    const careerBonus = getCareerBonus(gameState.currentSubject);
    const finalPoints = Math.floor(points * careerBonus);
    
    gameState.score += finalPoints;
    addXP(Math.floor(finalPoints / 2));
    
    updateHUD();
}

// Bônus da carreira
function getCareerBonus(subject) {
    const bonuses = {
        engineer: { matematica: 1.5, ciencias: 1.3, outros: 1.0 },
        writer: { portugues: 1.5, historia: 1.3, outros: 1.0 },
        geographer: { geografia: 1.5, historia: 1.3, outros: 1.0 },
        historian: { historia: 1.5, geografia: 1.3, outros: 1.0 },
        scientist: { ciencias: 1.5, matematica: 1.3, outros: 1.0 },
        polymath: { todos: 1.2 }
    };
    
    const career = gameState.player.career;
    if (career === 'polymath') return 1.2;
    
    const bonus = bonuses[career];
    return bonus[subject] || bonus.outros || 1.0;
}

// ===========================================
// CENÁRIOS TEMÁTICOS POR DISCIPLINA
// ===========================================

const scenarios = {
    portugues: {
        name: '📚 Biblioteca Mágica',
        bgColor: ['#2c3e50', '#34495e', '#4a5f7f'],
        objects: []
    },
    matematica: {
        name: '🔢 Cidade Matemática',
        bgColor: ['#3498db', '#5dade2', '#85c1e9'],
        objects: []
    },
    historia: {
        name: '🏛️ Museu Histórico',
        bgColor: ['#8e6f3e', '#a0826d', '#b8956a'],
        objects: []
    },
    geografia: {
        name: '🌍 Atlas Vivo',
        bgColor: ['#27ae60', '#52be80', '#73c6b6'],
        objects: []
    },
    ciencias: {
        name: '🔬 Laboratório Científico',
        bgColor: ['#9b59b6', '#af7ac5', '#c39bd3'],
        objects: []
    }
};

// Gerar objetos do cenário
function generateScenario(subject) {
    scenarios[subject].objects = [];
    
    if (subject === 'portugues') {
        // Biblioteca: estantes, livros, lâmpadas
        for (let i = 0; i < 5; i++) {
            scenarios[subject].objects.push({
                type: 'bookshelf',
                x: 200 + i * 250,
                y: GROUND_Y - 200,
                width: 100,
                height: 200
            });
        }
        // Livros flutuantes
        for (let i = 0; i < 10; i++) {
            scenarios[subject].objects.push({
                type: 'floatingBook',
                x: Math.random() * canvas.width,
                y: Math.random() * 300 + 100,
                speed: Math.random() * 0.5 + 0.2,
                rotation: 0
            });
        }
        // Lâmpadas
        for (let i = 0; i < 6; i++) {
            scenarios[subject].objects.push({
                type: 'lamp',
                x: 150 + i * 230,
                y: 80,
                glow: 0
            });
        }
        
    } else if (subject === 'matematica') {
        // Cidade: prédios, símbolos matemáticos, gráficos
        for (let i = 0; i < 6; i++) {
            scenarios[subject].objects.push({
                type: 'building',
                x: 100 + i * 230,
                y: GROUND_Y - (100 + Math.random() * 150),
                width: 80 + Math.random() * 40,
                height: 100 + Math.random() * 150,
                windows: Math.floor(Math.random() * 3) + 3
            });
        }
        // Símbolos matemáticos flutuantes
        const symbols = ['∑', '∫', 'π', '√', '∞', '≈', '÷', '×', '+', '−'];
        for (let i = 0; i < 15; i++) {
            scenarios[subject].objects.push({
                type: 'mathSymbol',
                symbol: symbols[Math.floor(Math.random() * symbols.length)],
                x: Math.random() * canvas.width,
                y: Math.random() * 400 + 50,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.05
            });
        }
        
    } else if (subject === 'historia') {
        // Museu: estátuas, quadros, colunas
        for (let i = 0; i < 4; i++) {
            scenarios[subject].objects.push({
                type: 'column',
                x: 200 + i * 300,
                y: GROUND_Y - 250,
                height: 250
            });
        }
        // Quadros históricos
        for (let i = 0; i < 6; i++) {
            scenarios[subject].objects.push({
                type: 'painting',
                x: 150 + i * 220,
                y: 120 + Math.random() * 100,
                width: 100,
                height: 80
            });
        }
        // Estátuas
        for (let i = 0; i < 3; i++) {
            scenarios[subject].objects.push({
                type: 'statue',
                x: 300 + i * 400,
                y: GROUND_Y - 120,
                height: 120
            });
        }
        
    } else if (subject === 'geografia') {
        // Atlas: montanhas, rios, árvores, nuvens
        for (let i = 0; i < 5; i++) {
            scenarios[subject].objects.push({
                type: 'mountain',
                x: 100 + i * 280,
                y: GROUND_Y - 180,
                height: 150 + Math.random() * 100,
                width: 200
            });
        }
        // Árvores
        for (let i = 0; i < 10; i++) {
            scenarios[subject].objects.push({
                type: 'tree',
                x: Math.random() * canvas.width,
                y: GROUND_Y - 80,
                size: Math.random() * 30 + 40
            });
        }
        // Nuvens animadas
        for (let i = 0; i < 8; i++) {
            scenarios[subject].objects.push({
                type: 'cloud',
                x: Math.random() * canvas.width,
                y: Math.random() * 200 + 50,
                width: 80 + Math.random() * 60,
                speed: Math.random() * 0.3 + 0.1
            });
        }
        
    } else if (subject === 'ciencias') {
        // Laboratório: tubos de ensaio, átomos, moléculas
        for (let i = 0; i < 6; i++) {
            scenarios[subject].objects.push({
                type: 'testTube',
                x: 150 + i * 210,
                y: GROUND_Y - 100,
                height: 80 + Math.random() * 40,
                color: ['#e74c3c', '#3498db', '#27ae60', '#f39c12', '#9b59b6'][Math.floor(Math.random() * 5)],
                bubbles: []
            });
        }
        // Átomos orbitando
        for (let i = 0; i < 8; i++) {
            scenarios[subject].objects.push({
                type: 'atom',
                x: Math.random() * canvas.width,
                y: Math.random() * 300 + 100,
                angle: Math.random() * Math.PI * 2,
                speed: Math.random() * 0.03 + 0.02,
                electrons: Math.floor(Math.random() * 3) + 2
            });
        }
    }
}

// Desenhar cenário
function drawScenario() {
    const scenario = scenarios[gameState.currentSubject];
    
    // Céu/Fundo com gradiente
    const bgGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bgGradient.addColorStop(0, scenario.bgColor[0]);
    bgGradient.addColorStop(0.5, scenario.bgColor[1]);
    bgGradient.addColorStop(1, scenario.bgColor[2]);
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Desenhar objetos específicos por disciplina
    scenario.objects.forEach(obj => {
        if (gameState.currentSubject === 'portugues') {
            drawPortuguesObjects(obj);
        } else if (gameState.currentSubject === 'matematica') {
            drawMatematicaObjects(obj);
        } else if (gameState.currentSubject === 'historia') {
            drawHistoriaObjects(obj);
        } else if (gameState.currentSubject === 'geografia') {
            drawGeografiaObjects(obj);
        } else if (gameState.currentSubject === 'ciencias') {
            drawCienciasObjects(obj);
        }
    });
    
    // Chão
    drawGround();
    
    // Nome do cenário
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.font = 'bold 28px Poppins';
    ctx.textAlign = 'center';
    ctx.fillText(scenario.name, canvas.width / 2, 50);
}

// Desenhar objetos de Português
function drawPortuguesObjects(obj) {
    if (obj.type === 'bookshelf') {
        // Estante
        ctx.fillStyle = '#654321';
        ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
        
        // Prateleiras
        ctx.fillStyle = '#4a3319';
        for (let i = 0; i < 5; i++) {
            ctx.fillRect(obj.x, obj.y + i * 40, obj.width, 5);
        }
        
        // Livros
        for (let shelf = 0; shelf < 5; shelf++) {
            for (let book = 0; book < 4; book++) {
                const colors = ['#e74c3c', '#3498db', '#27ae60', '#f39c12', '#9b59b6'];
                ctx.fillStyle = colors[Math.floor((obj.x + shelf + book) % colors.length)];
                ctx.fillRect(obj.x + 10 + book * 20, obj.y + shelf * 40 + 8, 18, 32);
                
                // Lombada
                ctx.fillStyle = 'rgba(0,0,0,0.2)';
                ctx.fillRect(obj.x + 10 + book * 20, obj.y + shelf * 40 + 8, 2, 32);
            }
        }
        
    } else if (obj.type === 'floatingBook') {
        // Livro flutuante
        obj.y += Math.sin(Date.now() / 1000 + obj.x) * 0.5;
        obj.rotation += 0.01;
        
        ctx.save();
        ctx.translate(obj.x, obj.y);
        ctx.rotate(obj.rotation);
        ctx.fillStyle = '#e74c3c';
        ctx.fillRect(-15, -20, 30, 40);
        ctx.fillStyle = '#c0392b';
        ctx.fillRect(-15, -20, 5, 40);
        ctx.strokeStyle = 'rgba(255,255,255,0.3)';
        ctx.lineWidth = 2;
        ctx.strokeRect(-15, -20, 30, 40);
        ctx.restore();
        
    } else if (obj.type === 'lamp') {
        // Lâmpada
        obj.glow = Math.sin(Date.now() / 500) * 0.3 + 0.7;
        
        // Corrente
        ctx.strokeStyle = 'rgba(255,255,255,0.3)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(obj.x, 0);
        ctx.lineTo(obj.x, obj.y);
        ctx.stroke();
        
        // Lâmpada
        const gradient = ctx.createRadialGradient(obj.x, obj.y + 20, 5, obj.x, obj.y + 20, 30);
        gradient.addColorStop(0, `rgba(255, 220, 100, ${obj.glow})`);
        gradient.addColorStop(1, 'rgba(255, 220, 100, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(obj.x, obj.y + 20, 30, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#f39c12';
        ctx.beginPath();
        ctx.moveTo(obj.x - 12, obj.y);
        ctx.lineTo(obj.x + 12, obj.y);
        ctx.lineTo(obj.x + 8, obj.y + 25);
        ctx.lineTo(obj.x - 8, obj.y + 25);
        ctx.closePath();
        ctx.fill();
    }
}

// Desenhar objetos de Matemática
function drawMatematicaObjects(obj) {
    if (obj.type === 'building') {
        // Prédio
        ctx.fillStyle = '#34495e';
        ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
        
        // Janelas
        ctx.fillStyle = '#f39c12';
        for (let row = 0; row < Math.floor(obj.height / 40); row++) {
            for (let col = 0; col < 3; col++) {
                ctx.fillRect(obj.x + 15 + col * 30, obj.y + 20 + row * 40, 20, 25);
            }
        }
        
        // Telhado
        ctx.fillStyle = '#2c3e50';
        ctx.beginPath();
        ctx.moveTo(obj.x - 10, obj.y);
        ctx.lineTo(obj.x + obj.width / 2, obj.y - 30);
        ctx.lineTo(obj.x + obj.width + 10, obj.y);
        ctx.closePath();
        ctx.fill();
    } else if (obj.type === 'mathSymbol') {
        // Símbolos matemáticos flutuantes
        obj.rotation += 0.02;
        obj.y += Math.sin(Date.now() / 1000 + obj.x) * 0.3;
        
        ctx.save();
        ctx.translate(obj.x, obj.y);
        ctx.rotate(obj.rotation);
        ctx.font = 'bold 40px Arial';
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(obj.symbol, 0, 0);
        ctx.restore();
    }
}

// Desenhar objetos de História
function drawHistoriaObjects(obj) {
    if (obj.type === 'column') {
        // Coluna greco-romana
        ctx.fillStyle = '#ecf0f1';
        ctx.fillRect(obj.x + 15, obj.y, 20, obj.height);
        
        // Capitel
        ctx.fillRect(obj.x, obj.y, 50, 30);
        
        // Base
        ctx.fillRect(obj.x + 5, obj.y + obj.height - 20, 40, 20);
        
        // Detalhes
        ctx.strokeStyle = '#bdc3c7';
        ctx.lineWidth = 2;
        for (let i = 0; i < obj.height; i += 15) {
            ctx.beginPath();
            ctx.moveTo(obj.x + 15, obj.y + i);
            ctx.lineTo(obj.x + 35, obj.y + i);
            ctx.stroke();
        }
    } else if (obj.type === 'painting') {
        // Quadro histórico
        ctx.fillStyle = '#8b4513';
        ctx.fillRect(obj.x - 5, obj.y - 5, obj.width + 10, obj.height + 10);
        
        ctx.fillStyle = '#d4a574';
        ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
        
        // "Imagem" abstrata
        const colors = ['#e74c3c', '#3498db', '#27ae60', '#f39c12'];
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = colors[i];
            ctx.fillRect(obj.x + 10 + i * 20, obj.y + 10, 15, obj.height - 20);
        }
    } else if (obj.type === 'statue') {
        // Estátua
        ctx.fillStyle = '#95a5a6';
        
        // Pedestal
        ctx.fillRect(obj.x + 10, obj.y + 100, 30, 50);
        
        // Corpo
        ctx.fillRect(obj.x + 15, obj.y + 50, 20, 50);
        
        // Cabeça
        ctx.beginPath();
        ctx.arc(obj.x + 25, obj.y + 40, 15, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Desenhar objetos de Geografia
function drawGeografiaObjects(obj) {
    if (obj.type === 'mountain') {
        // Montanha
        ctx.fillStyle = '#7f8c8d';
        ctx.beginPath();
        ctx.moveTo(obj.x, GROUND_Y);
        ctx.lineTo(obj.x + obj.width / 2, obj.y);
        ctx.lineTo(obj.x + obj.width, GROUND_Y);
        ctx.closePath();
        ctx.fill();
        
        // Neve no topo
        ctx.fillStyle = '#ecf0f1';
        ctx.beginPath();
        ctx.moveTo(obj.x + obj.width / 2 - 30, obj.y + 40);
        ctx.lineTo(obj.x + obj.width / 2, obj.y);
        ctx.lineTo(obj.x + obj.width / 2 + 30, obj.y + 40);
        ctx.closePath();
        ctx.fill();
    } else if (obj.type === 'tree') {
        // Árvore
        ctx.fillStyle = '#8b4513';
        ctx.fillRect(obj.x - 5, obj.y, 10, 40);
        
        // Copa
        ctx.fillStyle = '#27ae60';
        ctx.beginPath();
        ctx.arc(obj.x, obj.y - 10, 25, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(obj.x - 15, obj.y, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(obj.x + 15, obj.y, 20, 0, Math.PI * 2);
        ctx.fill();
    } else if (obj.type === 'cloud') {
        // Nuvem animada
        obj.x += 0.2;
        if (obj.x > canvas.width + 100) obj.x = -100;
        
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.beginPath();
        ctx.arc(obj.x, obj.y, 20, 0, Math.PI * 2);
        ctx.arc(obj.x + 25, obj.y, 25, 0, Math.PI * 2);
        ctx.arc(obj.x + 50, obj.y, 20, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Desenhar objetos de Ciências
function drawCienciasObjects(obj) {
    if (obj.type === 'testTube') {
        // Tubo de ensaio
        ctx.fillStyle = 'rgba(52, 152, 219, 0.3)';
        ctx.strokeStyle = '#3498db';
        ctx.lineWidth = 3;
        
        ctx.beginPath();
        ctx.roundRect(obj.x, obj.y, 20, 80, [0, 0, 10, 10]);
        ctx.fill();
        ctx.stroke();
        
        // Líquido
        ctx.fillStyle = obj.liquidColor || '#e74c3c';
        ctx.beginPath();
        ctx.roundRect(obj.x + 2, obj.y + 40, 16, 38, [0, 0, 8, 8]);
        ctx.fill();
        
        // Bolhas
        if (obj.bubbles) {
            obj.bubbles.forEach(bubble => {
                bubble.y -= 0.5;
                if (bubble.y < obj.y + 40) bubble.y = obj.y + 75;
                
                ctx.fillStyle = 'rgba(255,255,255,0.5)';
                ctx.beginPath();
                ctx.arc(obj.x + bubble.x, bubble.y, bubble.size, 0, Math.PI * 2);
                ctx.fill();
            });
        }
    } else if (obj.type === 'atom') {
        // Átomo com elétrons orbitando
        obj.rotation += 0.03;
        
        // Núcleo
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.arc(obj.x, obj.y, 12, 0, Math.PI * 2);
        ctx.fill();
        
        // Órbitas e elétrons
        for (let i = 0; i < 3; i++) {
            const angle = obj.rotation + (i * Math.PI * 2 / 3);
            const orbitRadius = 40 + i * 15;
            
            // Órbita
            ctx.strokeStyle = 'rgba(255,255,255,0.3)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(obj.x, obj.y, orbitRadius, 0, Math.PI * 2);
            ctx.stroke();
            
            // Elétron
            const ex = obj.x + Math.cos(angle) * orbitRadius;
            const ey = obj.y + Math.sin(angle) * orbitRadius;
            ctx.fillStyle = '#3498db';
            ctx.beginPath();
            ctx.arc(ex, ey, 6, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

// Desenhar chão
function drawGround() {
    // Chão com gradiente
    const groundGradient = ctx.createLinearGradient(0, GROUND_Y, 0, canvas.height);
    groundGradient.addColorStop(0, '#27ae60');
    groundGradient.addColorStop(1, '#229954');
    ctx.fillStyle = groundGradient;
    ctx.fillRect(0, GROUND_Y, canvas.width, canvas.height - GROUND_Y);
    
    // Grama (detalhes)
    ctx.strokeStyle = '#1e8449';
    ctx.lineWidth = 2;
    for (let i = 0; i < canvas.width; i += 10) {
        const height = Math.random() * 10 + 5;
        ctx.beginPath();
        ctx.moveTo(i, GROUND_Y);
        ctx.lineTo(i, GROUND_Y - height);
        ctx.stroke();
    }
}

// ========================================
// INICIALIZAÇÃO DO JOGO
// ========================================

// Carregar estado salvo e iniciar
window.onload = function() {
    console.log('🎮 EduQuest iniciando...');
    
    // Carregar dados salvos
    loadGameState();
    
    // Atualizar HUD
    updateHUD();
    
    // Gerar cenário inicial
    generateScenario(gameState.currentSubject);
    
    // Desenhar cenário inicial
    drawScenario();
    
    // Ocultar tela de carregamento
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                gameState.gameStarted = true;
            }, 500);
        }, 1000);
    } else {
        gameState.gameStarted = true;
    }
    
    console.log('✅ EduQuest carregado!');
    console.log('📊 Estado do jogo:', gameState);
};

// Loop de animação (se necessário no futuro)
function gameLoop() {
    if (!gameState.gameStarted || gameState.paused) return;
    
    // Física do jogador
    gameState.player.vy += GRAVITY;
    gameState.player.y += gameState.player.vy;
    
    // Limitar ao chão
    if (gameState.player.y >= GROUND_Y - gameState.player.height) {
        gameState.player.y = GROUND_Y - gameState.player.height;
        gameState.player.vy = 0;
        gameState.player.isJumping = false;
    }
    
    // Redesenhar
    drawScenario();
    
    requestAnimationFrame(gameLoop);
}

console.log('📦 eduquest-game.js carregado com sucesso!');