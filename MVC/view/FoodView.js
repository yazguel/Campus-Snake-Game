// FoodView.js
export class FoodView {
    constructor(ctx, model, cellSize, onAssetLoad) {
        this.ctx = ctx;
        this.model = model;
        this.cellSize = cellSize;
        this.onAssetLoad = onAssetLoad;

        this.foodImage = new Image();
        this.foodImage.src = 'assets/snake/snake-futter.png';
        this.foodImage.onload = () => {
            this.onAssetLoad && this.onAssetLoad();
        };
    }

    render() {
        const { ctx, model, cellSize } = this;
        const foodPos = model.food.getPosition();

        ctx.drawImage(
            this.foodImage,
            foodPos.x * cellSize,
            foodPos.y * cellSize,
            cellSize,
            cellSize
        );
    }
}
