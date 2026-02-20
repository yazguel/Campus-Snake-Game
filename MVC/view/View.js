import { SnakeView } from './SnakeView.js';
import { FoodView } from './FoodView.js';
import { MenueView } from './MenueView.js';

export class View {
    constructor(canvas, model) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.model = model;
        this.cellSize = canvas.width / model.boardCols;

        // Allgemeiner Callback, der aufgerufen wird, wenn ein Image fertig geladen ist
        this.onAssetLoad = () => this.render();

        // Hintergrundbild
        this.backgroundImage = new Image();

        // Subviews
        this.snakeView = new SnakeView(this.ctx, model, this.cellSize, this.onAssetLoad);
        this.foodView = new FoodView(this.ctx, model, this.cellSize, this.onAssetLoad);
        this.menueView = new MenueView(model);

        // Level-Change-Listener aus dem Model
        model.onLevelChange = (assetPath) => this.loadBackground(assetPath);

        // initialer Hintergrund
        this.loadBackground(model.backgroundAsset);
    }

    loadBackground(assetNameOrPath) {
    // wenn schon mit 'assets/' beginnt, nicht noch einmal davor hängen
    const assetPath = assetNameOrPath.startsWith('./MVC/assets/')
        ? assetNameOrPath
        : `./MVC/assets/${assetNameOrPath}`;

    if (this.backgroundImage.src.endsWith(assetPath)) {
        return;
    }

    this.backgroundImage.src = assetPath;
    this.backgroundImage.onload = () => {
        this.render();
    };
}


    render() {
        const { ctx, model, cellSize } = this;

        // HUD / Score etc.
        this.menueView.render();

        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Noch keine Schlange -> nichts rendern (Spiel nicht gestartet)
        if (!this.model.snake) {
            return;
        }

        // Hintergrund
        if (this.backgroundImage.complete && this.backgroundImage.naturalWidth > 0) {
            ctx.drawImage(this.backgroundImage, 0, 0, this.canvas.width, this.canvas.height);
        } else {
            ctx.fillStyle = 'gray';
            ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }

        // Schlange & Food
        this.snakeView.render();
        this.foodView.render();
    }
}
