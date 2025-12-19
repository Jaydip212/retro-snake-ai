/**
 * Retro Snake AI - AI Logic
 * Implements BFS pathfinding and Auto-Play logic.
 */

class SnakeAI {
    constructor(game) {
        this.game = game;
    }

    /**
     * Finds the shortest path to food using BFS.
     * Returns the next move {dir, x, y} or null if no path.
     */
    findPathToFood() {
        const head = this.game.snake[0];
        const food = this.game.food;
        const queue = [{ pos: head, path: [] }];
        const visited = new Set();
        visited.add(`${head.x},${head.y}`);

        while (queue.length > 0) {
            const { pos, path } = queue.shift();

            if (pos.x === food.x && pos.y === food.y) {
                return path[0]; // Return the first move in the path
            }

            const moves = this.game.getPossibleMoves([pos, ...this.game.snake.slice(0, -1)], food);

            for (const move of moves) {
                const key = `${move.x},${move.y}`;
                if (!visited.has(key)) {
                    visited.add(key);
                    queue.push({ pos: move, path: [...path, move] });
                }
            }
        }
        return null;
    }

    /**
     * Fallback logic: If no path to food, pick the move that keeps the most space open
     * or at least avoids immediate death.
     */
    findSurvivalMove() {
        const moves = this.game.getPossibleMoves(this.game.snake, this.game.food);
        if (moves.length === 0) return null;

        // Pick move with most neighbors to keep options open (simple heuristic)
        return moves.sort((a, b) => {
            const aNeighbors = this.game.getPossibleMoves([{ x: a.x, y: a.y }, ...this.game.snake.slice(0, -1)], this.game.food).length;
            const bNeighbors = this.game.getPossibleMoves([{ x: b.x, y: b.y }, ...this.game.snake.slice(0, -1)], this.game.food).length;
            return bNeighbors - aNeighbors;
        })[0];
    }

    getNextMove() {
        const pathToFood = this.findPathToFood();
        if (pathToFood) return pathToFood;

        // If no direct path to food, try survival
        return this.findSurvivalMove();
    }
}

const ai = new SnakeAI(game);
