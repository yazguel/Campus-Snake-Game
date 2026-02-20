export class FoodView {
    constructor(ctx, model, cellSize, onAssetLoad) {
        this.ctx = ctx;
        this.model = model;
        this.cellSize = cellSize;
        this.onAssetLoad = onAssetLoad;

        this.foodImage = new Image();
        this.foodImage.src = './MVC/assets/snake/snake-futter.png';
        this.foodImage.onload = () => {
            this.onAssetLoad && this.onAssetLoad();
        };
    }

    render() {
        const { ctx, model, cellSize } = this;
        const foodPos = this.model.food.position;

        ctx.drawImage(
            this.foodImage,
            foodPos.x * cellSize,
            foodPos.y * cellSize,
            cellSize,
            cellSize
        );
    }
}
