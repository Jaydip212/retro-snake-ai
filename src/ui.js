/**
 * Retro Snake AI - UI & Controller
 * Manages rendering, input, and the game loop.
 */

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const highScoreEl = document.getElementById('high-score');
const speedEl = document.getElementById('speed-val');
const hintEl = document.getElementById('hint-direction');
const aiToggleBtn = document.getElementById('ai-toggle');
const gameOverEl = document.getElementById('game-over');
const restartBtn = document.getElementById('restart-btn');

let highscore = localStorage.getItem('snake-highscore') || 0;
highScoreEl.innerText = String(highscore).padStart(3, '0');

let isAIAutoPlay = false;
let gameLoopTimeout;

function init() {
    setupInput();
    gameLoop();
}

function setupInput() {
    window.addEventListener('keydown', (e) => {
        if (isAIAutoPlay) return; // Disable manual input in auto-play

        switch (e.key) {
            case 'ArrowUp': game.setDirection('UP'); break;
            case 'ArrowDown': game.setDirection('DOWN'); break;
            case 'ArrowLeft': game.setDirection('LEFT'); break;
            case 'ArrowRight': game.setDirection('RIGHT'); break;
        }
    });

    aiToggleBtn.addEventListener('click', () => {
        isAIAutoPlay = !isAIAutoPlay;
        aiToggleBtn.classList.toggle('active', isAIAutoPlay);
        aiToggleBtn.innerText = `LET AI PLAY: ${isAIAutoPlay ? 'ON' : 'OFF'}`;
    });

    restartBtn.addEventListener('click', () => {
        game.reset();
        gameOverEl.classList.add('hidden');
        clearTimeout(gameLoopTimeout);
        gameLoop();
    });
}

function draw() {
    // Clear Canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const size = GameConfig.gridSize;

    // Draw Food
    ctx.fillStyle = '#ff3131';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ff3131';
    ctx.fillRect(game.food.x * size + 2, game.food.y * size + 2, size - 4, size - 4);
    ctx.shadowBlur = 0;

    // Draw Snake
    game.snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? '#fff' : '#00ff41'; // White head, green body
        ctx.fillRect(segment.x * size + 1, segment.y * size + 1, size - 2, size - 2);
    });

    // Update Dashboard
    scoreEl.innerText = String(game.score).padStart(3, '0');
    speedEl.innerText = `${(150 / game.speed).toFixed(1)}x`;

    if (game.score > highscore) {
        highscore = game.score;
        localStorage.setItem('snake-highscore', highscore);
        highScoreEl.innerText = String(highscore).padStart(3, '0');
    }

    // AI Hint Logic
    const nextAIMove = ai.getNextMove();
    if (nextAIMove) {
        hintEl.innerText = nextAIMove.dir;
        // Visual indicator for AI suggestion (optional: subtle highlight on canvas)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.strokeRect(nextAIMove.x * size, nextAIMove.y * size, size, size);
    } else {
        hintEl.innerText = "NONE";
    }
}

function gameLoop() {
    if (game.isGameOver) {
        gameOverEl.classList.remove('hidden');
        return;
    }

    if (isAIAutoPlay) {
        const nextMove = ai.getNextMove();
        if (nextMove) {
            game.setDirection(nextMove.dir);
        }
    }

    game.update();
    draw();

    gameLoopTimeout = setTimeout(gameLoop, game.speed);
}

// Start the game
init();
