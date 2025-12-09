export class GameController {

    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.interval = null;
        this.lastRenderTime = 0;
        this.currentLevelIndex = 1;
        this.keydownHandler = null; 
        this.eventsBound = false;
        this.renderLoopRunning = false;
        this.animationFrameId = null;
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
        this.model.gameOver = false;
        this.model.paused = false;
        this.model.gameOverTriggered = false;
        this.model.score = 0;

        const startLength = 3;
        this.model.snake = this.model.createSnake(
            this.model.initialSnakeX, 
            this.model.initialSnakeY, 
            startLength
        );
        
        this.model.food = this.spawnFood();
    }

    // Platziert das Essen an einer zufälligen, freien Position
    spawnFood() {
        let newPos;
        do {
            newPos = {
                x: Math.floor(Math.random() * this.model.cols),
                y: Math.floor(Math.random() * this.model.rows)
            };
        } while (
            this.model.snake.isOnSnake(newPos) || 
            this.model.isObstacle(newPos)
        );

        if (this.model.food) {
            this.model.food.setPosition(newPos);
        } else {
            this.model.food = this.model.createFood(newPos);
        }
        return this.model.food;
    }

    // Aktualisiert den Spielzustand pro Tick
    updateGame() {
        if (this.model.gameOver || this.model.paused) return;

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
            nextHead.x >= this.model.cols ||
            nextHead.y < 0 ||
            nextHead.y >= this.model.rows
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
        const newHead = this.model.snake.move();

        // 4. Essen gefangen?
        const foodPos = this.model.food.getPosition();
        if (newHead.x === foodPos.x && newHead.y === foodPos.y) {
            this.model.score++;

            if (this.model.score >= 10) {
                this.handleWin();
                return;
            }
            // Wachsen: nicht schrumpfen
            this.spawnFood();
        } else {
            // Normaler Zug: Schwanz entfernen
            this.model.snake.shrink();
        }
    }

    // Behandelt Game Over
    handleGameOver() {
        this.model.gameOver = true;
        if (!this.model.gameOverTriggered) {
            this.model.gameOverTriggered = true;
            if (this.model.onGameOver) {
                this.model.onGameOver();
            }
        }
    }

    // Behandelt Gewinn
    handleWin() {
        this.model.gameOver = true;
        this.model.gameOverTriggered = true;
        if (this.model.onWin) {
            this.model.onWin();
        }
    }

    // Richtungsänderung
    changeDirection(newDir) {
        this.model.snake.changeDirection(newDir);
    }

    bindEvents() {
        if (this.eventsBound) return;
        
        this.keydownHandler = (e) => {
            if (e.key === 'Escape') {
                if (this.model.snake && !this.model.gameOver) {
                    this.togglePause();
                }
                return;
            }

            if (this.model.paused || !this.model.snake) return;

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
        this.model.paused = !this.model.paused;
        this.showPauseMenu(this.model.paused);
        return this.model.paused;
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
        this.model.paused = false;
        this.showPauseMenu(false);
    }

    restart() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        this.model.paused = false;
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
        this.model.paused = false;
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