# Retro Snake AI - Kiro Week 4 Challenge

## Project Overview
**Retro Snake AI** is a classic snake game built with a modern AI twist. It features a retro pixel-art aesthetic and an integrated AI brain that can either guide the player with hints or take full control of the snake.

## Features
- **Retro Aesthetic**: Neon green on black canvas with CRT scanline effects.
- **AI Hint System**: Real-time BFS (Breadth-First Search) analyzing the board to suggest the optimal move.
- **AI Auto-Play**: Enable "Let AI Play" to watch the BFS-driven AI dominate the game.
- **Adaptive Difficulty**: The game speed increases as you score higher, and the AI adapts its calculations accordingly.
- **Pure JavaScript**: No external libraries; built with vanilla JS and HTML5 Canvas.

## How to Run
1. Open `index.html` in any modern web browser.
2. Use **Arrow Keys** to play manually.
3. Click **"LET AI PLAY"** to toggle autonomous mode.
4. Watch the AI Suggestions at the bottom if playing manually.

## AI Logic Explained
- **Shortest Path**: The AI uses Breadth-First Search (BFS) to find the quickest route to the food cell.
- **Collision Prediction**: Before moving, the AI simulates the result to ensure it doesn't collide with walls or its own tail.
- **Survival Heuristic**: If no path to food is found (e.g., the snake is trapped), the AI switches to a "Survival Mode" where it picks the move that leaves the most adjacent cells open.

## Kiro Week 4 Alignment
This project aligns with the **"Retro Revival"** theme by taking the 80s arcade staple "Snake" and upgrading it with a sophisticated AI layer, bridges the gap between classic gaming and modern engineering.

---
### Submission Links
- **AWS Builder Center Blog**: https://builder.aws.com/content/373ebZbibwzBXPHNdOcsPUCXYoI/retro-revival-rebuilding-the-classic-snake-game-with-an-ai-twist-using-kiro
- **Live Demo**: https://github.com/Jaydip212/retro-snake-ai.git

*Created for Kiro Week 4 Challenge: Retro Revival.*
