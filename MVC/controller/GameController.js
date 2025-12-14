import { ModelController } from "./ModelController.js";
import { SoundManager } from './SoundManager.js';


export class GameController {

    constructor(view, model,  soundManager) {
        this.model = model;

        this.onWin = null;
        this.onGameOver = null;
        this.paused = false;
        this.gameOver = false;
        this.gameOverTriggered = false;

        this.view = view;
        this.interval = null;
        this.lastRenderTime = 0;
        this.currentLevelIndex = 1;
        this.keydownHandler = null; 
        this.eventsBound = false;
        this.renderLoopRunning = false;
        this.animationFrameId = null;

        // Eingabe-Queue für schnelle Richtungsänderungen
        this.inputQueue = [];
        this.maxQueueSize = 2;

        //Sound
        this.soundManager = soundManager;
    }

    start(levelIndex) {
        this.currentLevelIndex = levelIndex;
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        this.stopRenderLoop();
        if (!this.eventsBound) {
            this.bindEvents();
        }
        this.inputQueue = [];
        this.loadLevel(levelIndex - 1);
        this.view.render();
        this.gameLoop();
        this.renderLoop();
        this.showPauseMenu(false);
    }

    // Lädt ein Level und setzt das Spiel zurück
    loadLevel(levelIndex) {
        this.model.loadLevel(levelIndex);
        this.resetGame();
    }

    // Setzt das Spiel zurück
    resetGame() {
        this.gameOver = false;
        this.paused = false;
        this.gameOverTriggered = false;
        this.model.score = 0;
        this.inputQueue = [];

        const startLength = 3;
        this.model.createNewSnake(this.model.initialSnakeX, this.model.initialSnakeY, startLength);
        this.model.createNewFood();
        this.model.spawnFood();
    }

    // Aktualisiert den Spielzustand pro Tick
    updateGame() {
        if (this.gameOver || this.paused) return;

        if (this.inputQueue.length > 0) {
            const nextDir = this.inputQueue.shift();
            this.model.changeDirection(nextDir);
        }

        const head = this.model.snake.getHead();
        const dir = this.model.snake.nextDirection || this.model.snake.direction;

        // Nächste Kopfposition berechnen
        const nextHead = { x: head.x, y: head.y };

        switch (dir) {
            case 'up': nextHead.y--; break;
            case 'down': nextHead.y++; break;
            case 'left': nextHead.x--; break;
            case 'right': nextHead.x++; break;
        }

        // 1. Kollision mit Wänden prüfen
        if (
            nextHead.x < 0 ||
            nextHead.x >= this.model.boardCols ||
            nextHead.y < 0 ||
            nextHead.y >= this.model.boardRows
        ) {
            this.handleGameOver();
            return;
        }

        // 2. Kollision mit sich selbst prüfen
        if (this.model.snake.body.some(part => 
            part.x === nextHead.x && part.y === nextHead.y)) {
            this.handleGameOver();
            return;
        }

        // 3. Kollision mit Hindernissen prüfen
        if (this.model.isObstacle(nextHead)) {
            this.handleGameOver();
            return;
        }

        // Sicherer Zug - Schlange bewegen
        const newHead = this.model.moveSnake();

        // 4. Essen gefangen?
        const foodPos = this.model.food.position;
        if (newHead.x === foodPos.x && newHead.y === foodPos.y) {
            this.model.score++;
            this.soundManager.play('eat');

            if (this.model.score >= 10) {
                this.handleWin();
                return;
            }
            // Wachsen: nicht schrumpfen
            this.model.spawnFood();
        } else {
            // Normaler Zug: Schwanz entfernen
            this.model.shrinkSnake();
        }
    }

    // Behandelt Game Over
    handleGameOver() {
        this.gameOver = true;
        if (!this.gameOverTriggered) {
            this.gameOverTriggered = true;
            this.soundManager.play('lose');
            if (this.onGameOver) {
                this.onGameOver();
            }
        }
    }

    // Behandelt Gewinn
    handleWin() {
        this.gameOver = true;
        this.gameOverTriggered = true;
        this.soundManager.play('win');
        if (this.onWin) {
            this.onWin();
        }
    }

    // Richtungsänderung
    changeDirection(newDir) {
        let currentDir;
        if (this.inputQueue.length > 0) {
            currentDir = this.inputQueue[this.inputQueue.length - 1];
        } else {
            currentDir = this.model.snake.nextDirection || this.model.snake.direction;
        }

        if (this.inputQueue.length < this.maxQueueSize && (this.inputQueue.length === 0 || this.inputQueue[this.inputQueue.length - 1] !== newDir)) {
            this.inputQueue.push(newDir);
        }
    }
    bindEvents() {
        if (this.eventsBound) return;
        
        this.keydownHandler = (e) => {
            if (e.key === 'Escape') {
                if (this.model.snake && !this.gameOver) {
                    this.togglePause();
                }
                return;
            }

            if (this.paused || !this.model.snake) return;

            const dirMap = {
                ArrowUp: 'up', w: 'up',
                ArrowDown: 'down', s: 'down',
                ArrowLeft: 'left', a: 'left',
                ArrowRight: 'right', d: 'right'
            };

            if (dirMap[e.key]) {
                this.changeDirection(dirMap[e.key]);
            }
        };
        
        document.addEventListener('keydown', this.keydownHandler);
        this.eventsBound = true;
    }

    togglePause() {
        this.paused = !this.paused;
        this.showPauseMenu(this.paused);
        return this.paused;
    }

    showPauseMenu(show) {
        const pauseMenu = document.getElementById('pause-menu');
        if (pauseMenu) {
            if (show) {
                pauseMenu.classList.add('active');
            } else {
                pauseMenu.classList.remove('active');
            }
        }
    }

    resume() {
        this.paused = false;
        this.showPauseMenu(false);
    }

    restart() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        this.paused = false;
        this.loadLevel(this.currentLevelIndex - 1);
        if (!this.renderLoopRunning) {
            this.renderLoop();
        }
        this.gameLoop();
        this.showPauseMenu(false);
    }

    stop() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        this.stopRenderLoop();
        this.paused = false;
        this.showPauseMenu(false);
        if (this.eventsBound && this.keydownHandler) {
            document.removeEventListener('keydown', this.keydownHandler);
            this.eventsBound = false;
            this.keydownHandler = null;
        }
        if (this.model.snake) {
            this.model.snake = null;
        }
        const canvas = document.getElementById('gameCanvas');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    gameLoop() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        this.interval = setInterval(() => {
            this.updateGame();
        }, this.model.speed);
    }

    renderLoop() {
        if (!this.renderLoopRunning) {
            this.renderLoopRunning = true;
        }
        this.view.render();
        this.animationFrameId = requestAnimationFrame(this.renderLoop.bind(this));
    }

    stopRenderLoop() {
        this.renderLoopRunning = false;
        if (this.animationFrameId !== null) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }
}