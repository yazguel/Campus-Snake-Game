export class GameView {
    constructor(canvas, model) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.model = model;
        this.cellSize = canvas.width / model.cols;
    }

    render() {
        const { ctx, model, cellSize } = this;
        
        // Hintergrund löschen
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Snake zeichnen
        ctx.fillStyle = 'lime';
        for (const part of model.snake) {
            ctx.fillRect(
                part.x * cellSize, 
                part.y * cellSize, 
                cellSize - 1, 
                cellSize - 1
            );
        }

        // Essen zeichnen
        ctx.fillStyle = 'red';
        ctx.fillRect(
            model.food.x * cellSize, 
            model.food.y * cellSize, 
            cellSize - 1, 
            cellSize - 1
        );
    }
}