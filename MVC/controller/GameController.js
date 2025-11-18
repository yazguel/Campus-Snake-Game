export class GameController {

    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.interval = null;
        this.lastRenderTime = 0; 
    }

    start() {
        this.bindEvents();
        this.gameLoop();    // Startet Game Loop (Logik)
        this.renderLoop();  // Startet Render Loop (Zeichnen)
    }

    // Bindet Event-Listener für ASDW und Pfeiltasten
    bindEvents() {
        document.addEventListener('keydown', (e) => {
        const dirMap = {
        ArrowUp: 'up', W: 'up',
        ArrowDown: 'down', S: 'down',
        ArrowLeft: 'left', A: 'left',
        ArrowRight: 'right', D: 'right'
        };
        
        const key = e.key.toUpperCase();

        if (dirMap[key]) this.model.changeDirection(dirMap[key]);
    });
    }

    // Game Loop - Feste Taktung (150ms)
    gameLoop() {
        this.interval = setInterval(() => {
        this.model.update(); 
        }, 150);
    }
    
    // Render Loop - Synchron mit Browser-Fps
    renderLoop() {
        this.view.render(); 
        
        requestAnimationFrame(this.renderLoop.bind(this));
    }
}