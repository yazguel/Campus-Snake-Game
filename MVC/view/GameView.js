export class GameView {
    // Initialisierung mit Canvas und Model
    constructor(canvas, model) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.model = model;
        this.cellSize = canvas.width / model.cols;

        // Hintergrundbild laden
        this.backgroundImage = new Image();
        this.backgroundImage.src = 'assets/mensa.png'; 
        //Sicherstellen, dass das Bild geladen ist, bevor es gezeichnet wird
        this.backgroundImage.onload = () => {
            // Nach dem Laden einmal neu rendern, falls das Spiel schon läuft
            this.render(); 
        };
    }

    // Zeichnet den aktuellen Spielzustand
    render() {
        const { ctx, model, cellSize } = this;
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Hintergrundbild zeichnen, wenn geladen
        if (this.backgroundImage.complete && this.backgroundImage.naturalWidth > 0) {
            // Zeichne das Bild, skaliert auf die Größe des Canvas
            ctx.drawImage(this.backgroundImage, 0, 0, this.canvas.width, this.canvas.height);
        } else {
            // Fallback: Wenn Bild nicht geladen ist, zeichne weiterhin einen gelben Hintergrund
            ctx.fillStyle = 'yellow';
            ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }


        // Schlange (Snake)
        ctx.fillStyle = 'lime';
        for (const part of model.snake.body) {
        ctx.fillRect(part.x * cellSize, part.y * cellSize, cellSize - 1, cellSize - 1);
        }

        // Essen (Food)
        ctx.fillStyle = 'red';
        const foodPos = model.food.getPosition();
        ctx.fillRect(foodPos.x * cellSize, foodPos.y * cellSize, cellSize - 1, cellSize - 1);

    }
}