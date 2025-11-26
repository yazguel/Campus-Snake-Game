import { GameController } from './GameController.js';

export class MainController {
    constructor (model, view) {
        this.gameController = new GameController(model, view);
    }

    start() {
        this.bindEvents();
    }

    bindEvents() {
        document.addEventListener('keydown', (e) => {
        const levelChoices = {
            '1': 1, '2': 2, '3': 3
        };
        
        if (levelChoices[e.key]) {
            this.gameController.start(levelChoices[e.key]);
        } else if (e.key === ' ') {
            this.gameController.start(1);
        }
        },
        { once: true });
    }

}