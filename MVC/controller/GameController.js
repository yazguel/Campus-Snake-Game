// controller/GameController.js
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
        this.model.loadLevel(levelIndex - 1);
        this.view.render();
        this.gameLoop();
        this.renderLoop();
        this.showPauseMenu(false);
    }

    bindEvents() {
        if (this.eventsBound) return;
        
        this.keydownHandler = (e) => {
            if (e.key === 'Escape') {
                if (this.model.snake && !this.model.gameOver) {
                    const isPaused = this.model.togglePause();
                    this.showPauseMenu(isPaused);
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
                this.model.changeDirection(dirMap[e.key]);
            } else if (e.key === ' ' && this.model.gameOver) {
                this.model.nextLevel();
            }
        };
        
        document.addEventListener('keydown', this.keydownHandler);
        this.eventsBound = true;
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
        this.model.resume();
        this.showPauseMenu(false);
    }

    restart() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        this.model.resume();
        this.model.loadLevel(this.currentLevelIndex - 1);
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
        this.model.resume();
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
            this.model.update();
        }, this.model.currentSpeed());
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