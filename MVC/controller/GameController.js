// controller/GameController.js
export class GameController {

    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.interval = null;
        this.lastRenderTime = 0;
    }

    start(levelIndex) {
        this.bindEvents();
        this.model.loadLevel(levelIndex - 1);
        this.gameLoop();
        this.renderLoop();
    }

    // Steuerungs-Events binden
    bindEvents() {
        document.addEventListener('keydown', (e) => {
            const dirMap = {
                ArrowUp: 'up', w: 'up',
                ArrowDown: 'down', s: 'down',
                ArrowLeft: 'left', a: 'left',
                ArrowRight: 'right', d: 'right'
            };

            if (dirMap[e.key]) {
                this.model.changeDirection(dirMap[e.key]);
            } else if (e.key === ' ' && this.model.gameOver) {
                // Leertaste drückt bei Game Over -> Nächstes Level laden
                this.model.nextLevel();
            }
        });
    }

    // Game Loop - Feste Taktung (150ms)
    gameLoop() {
        this.interval = setInterval(() => {
            this.model.update();
        }, this.model.currentSpeed());
    }

    // Render Loop - Synchron mit Browser-Fps
    renderLoop() {
        this.view.render();
        requestAnimationFrame(this.renderLoop.bind(this));
    }
}