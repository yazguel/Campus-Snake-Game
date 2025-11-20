export class GameView {
    // Initialisierung mit Canvas und Model
    constructor(canvas, model) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.model = model;
        this.cellSize = canvas.width / model.cols;
    }

    // Zeichnet den aktuellen Spielzustand
    render() {
        const { ctx, model, cellSize } = this;
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Hintergrund
        ctx.fillStyle = 'yellow';
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);


        // Schlange
        ctx.fillStyle = 'lime';
        for (const part of model.snake.body) {
        ctx.fillRect(part.x * cellSize, part.y * cellSize, cellSize - 1, cellSize - 1);
        }

        // Essen
        ctx.fillStyle = 'red';
        const foodPos = model.food.getPosition();
        ctx.fillRect(foodPos.x * cellSize, foodPos.y * cellSize, cellSize - 1, cellSize - 1);

    }
}