export class GameController {

    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.interval = null;
    }

    start() {
        this.bindEvents();
        this.loop();
    }

    bindEvents() {
        document.addEventListener('keydown', (e) => {
        const dirMap = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right'
        };
        if (dirMap[e.key]) this.model.changeDirection(dirMap[e.key]);
    });
    }

    loop() {
        this.interval = setInterval(() => {
        this.model.update();
        this.view.render();
        }, 150);
    }
}
