/**
 * Retro Snake AI - Core Game Logic
 * Handles state, movement, and collisions.
 */

const GameConfig = {
    gridSize: 20,
    initialSpeed: 150,
    minSpeed: 50,
    speedStep: 5,
    canvasSize: 400
};

class SnakeGame {
    constructor() {
        this.reset();
    }

    reset() {
        this.snake = [
            { x: 10, y: 10 },
            { x: 10, y: 11 },
            { x: 10, y: 12 }
        ];
        this.direction = 'UP';
        this.nextDirection = 'UP';
        this.score = 0;
        this.food = this.generateFood();
        this.speed = GameConfig.initialSpeed;
        this.isGameOver = false;
        this.isPaused = false;
        this.gridCount = GameConfig.canvasSize / GameConfig.gridSize;
    }

    generateFood() {
        let newFood;
        while (true) {
            newFood = {
                x: Math.floor(Math.random() * this.gridCount),
                y: Math.floor(Math.random() * this.gridCount)
            };
            // Ensure food doesn't spawn on snake body
            const collision = this.snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
            if (!collision) break;
        }
        return newFood;
    }

    setDirection(dir) {
        // Prevent 180-degree turns
        const opposites = { 'UP': 'DOWN', 'DOWN': 'UP', 'LEFT': 'RIGHT', 'RIGHT': 'LEFT' };
        if (opposites[dir] !== this.direction) {
            this.nextDirection = dir;
        }
    }

    update() {
        if (this.isGameOver || this.isPaused) return;

        this.direction = this.nextDirection;
        const head = { ...this.snake[0] };

        switch (this.direction) {
            case 'UP': head.y -= 1; break;
            case 'DOWN': head.y += 1; break;
            case 'LEFT': head.x -= 1; break;
            case 'RIGHT': head.x += 1; break;
        }

        // Collision Check: Walls
        if (head.x < 0 || head.x >= this.gridCount || head.y < 0 || head.y >= this.gridCount) {
            this.isGameOver = true;
            return;
        }

        // Collision Check: Self
        if (this.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            this.isGameOver = true;
            return;
        }

        this.snake.unshift(head);

        // Check Food
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            this.food = this.generateFood();
            // Adaptive Difficulty: Speed up
            if (this.speed > GameConfig.minSpeed) {
                this.speed -= GameConfig.speedStep;
            }
        } else {
            this.snake.pop();
        }
    }

    // Helper for AI to simulate moves without modifying state
    getPossibleMoves(snake, food) {
        const head = snake[0];
        const moves = [
            { dir: 'UP', x: head.x, y: head.y - 1 },
            { dir: 'DOWN', x: head.x, y: head.y + 1 },
            { dir: 'LEFT', x: head.x - 1, y: head.y },
            { dir: 'RIGHT', x: head.x + 1, y: head.y }
        ];

        return moves.filter(move => {
            // Wall collision
            if (move.x < 0 || move.x >= this.gridCount || move.y < 0 || move.y >= this.gridCount) return false;
            // Self collision (excluding tail as it moves)
            const body = snake.slice(0, -1);
            if (body.some(seg => seg.x === move.x && seg.y === move.y)) return false;
            return true;
        });
    }
}

// Global game instance
const game = new SnakeGame();
