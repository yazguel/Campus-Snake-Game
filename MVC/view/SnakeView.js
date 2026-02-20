export class SnakeView {
    constructor(ctx, model, cellSize, onAssetLoad) {
        this.ctx = ctx;
        this.model = model;
        this.cellSize = cellSize;
        this.onAssetLoad = onAssetLoad;

        // Köpfe
        this.snakeHeadRight = new Image();
        this.snakeHeadRight.src = './MVC/assets/snake/Snake-Head-rechts.png';

        this.snakeHeadLeft = new Image();
        this.snakeHeadLeft.src = './MVC/assets/snake/Snake-Head-links.png';

        this.snakeHeadUp = new Image();
        this.snakeHeadUp.src = './MVC/assets/snake/Snake-Head-Up.png';

        this.snakeHeadDown = new Image();
        this.snakeHeadDown.src = './MVC/assets/snake/Snake-Head-down.png';

        // Gerade Körperteile
        this.bodyHorizontal = new Image();
        this.bodyHorizontal.src = './MVC/assets/snake/Snake-Body-horizontal.png';

        this.bodyVertical = new Image();
        this.bodyVertical.src = './MVC/assets/snake/Snake-Body-vertikal.png';

        // Knicke
        this.bodyKnickTopLeft = new Image();
        this.bodyKnickTopLeft.src = './MVC/assets/snake/Snake-Body-Knick-top-links.png';

        this.bodyKnickTopRight = new Image();
        this.bodyKnickTopRight.src = './MVC/assets/snake/Snake-Body-Knick-top-rechts.png';

        this.bodyKnickBottomLeft = new Image();
        this.bodyKnickBottomLeft.src = './MVC/assets/snake/Snake-Body-Knick-bottom-links.png';

        this.bodyKnickBottomRight = new Image();
        this.bodyKnickBottomRight.src = './MVC/assets/snake/Snake-Body-Knick-bottom-rechts.png';

        // Tail
        this.tailUp = new Image();
        this.tailUp.src = './MVC/assets/snake/Snake-Body-Tail-down.png';

        this.tailDown = new Image();
        this.tailDown.src = './MVC/assets/snake/Snake-Body-Tail-up.png';

        this.tailLeft = new Image();
        this.tailLeft.src = './MVC/assets/snake/Snake-Body-Tail-links.png';

        this.tailRight = new Image();
        this.tailRight.src = './MVC/assets/snake/Snake-Body-Tail-rechts.png';

        // alle Images triggern Render nach dem Laden
        const onLoad = () => this.onAssetLoad && this.onAssetLoad();
        this.snakeHeadRight.onload = onLoad;
        this.snakeHeadLeft.onload = onLoad;
        this.snakeHeadUp.onload = onLoad;
        this.snakeHeadDown.onload = onLoad;
        this.bodyHorizontal.onload = onLoad;
        this.bodyVertical.onload = onLoad;
        this.bodyKnickTopLeft.onload = onLoad;
        this.bodyKnickTopRight.onload = onLoad;
        this.bodyKnickBottomLeft.onload = onLoad;
        this.bodyKnickBottomRight.onload = onLoad;
        this.tailUp.onload = onLoad;
        this.tailDown.onload = onLoad;
        this.tailLeft.onload = onLoad;
        this.tailRight.onload = onLoad;
    }

    getDir(dx, dy) {
        if (dx === 1 && dy === 0) return 'right';
        if (dx === -1 && dy === 0) return 'left';
        if (dx === 0 && dy === 1) return 'down';
        if (dx === 0 && dy === -1) return 'up';
        return null;
    }

    getBodyImageForSegment(index, snakeBody) {
        const lastIndex = snakeBody.length - 1;
        const part = snakeBody[index];

        // Kopf
        if (index === 0) {
            const dir = this.model.snake.direction;

            switch (dir) {
                case 'up': return this.snakeHeadUp;
                case 'down': return this.snakeHeadDown;
                case 'left': return this.snakeHeadLeft;
                case 'right': return this.snakeHeadRight;
                default: return this.snakeHeadRight;
            }
        }

        // Schwanz
        if (index === lastIndex) {
            const prev = snakeBody[index - 1];
            const dx = prev.x - part.x;
            const dy = prev.y - part.y;
            const dir = this.getDir(dx, dy);

            switch (dir) {
                case 'up': return this.tailUp;
                case 'down': return this.tailDown;
                case 'left': return this.tailLeft;
                case 'right': return this.tailRight;
                default: return this.tailRight;
            }
        }

        // Mittelteil
        const prev = snakeBody[index - 1];
        const next = snakeBody[index + 1];

        const dirToPrev = this.getDir(prev.x - part.x, prev.y - part.y);
        const dirToNext = this.getDir(next.x - part.x, next.y - part.y);

        // Gerade horizontal
        if (
            (dirToPrev === 'left' && dirToNext === 'right') ||
            (dirToPrev === 'right' && dirToNext === 'left')
        ) {
            return this.bodyHorizontal;
        }

        // Gerade vertikal
        if (
            (dirToPrev === 'up' && dirToNext === 'down') ||
            (dirToPrev === 'down' && dirToNext === 'up')
        ) {
            return this.bodyVertical;
        }

        // Ecke
        const pair = `${dirToPrev}-${dirToNext}`;

        switch (pair) {
            case 'up-left':
            case 'left-up':
                return this.bodyKnickTopLeft;

            case 'up-right':
            case 'right-up':
                return this.bodyKnickTopRight;

            case 'down-left':
            case 'left-down':
                return this.bodyKnickBottomLeft;

            case 'down-right':
            case 'right-down':
                return this.bodyKnickBottomRight;
        }

        // Fallback
        return this.bodyHorizontal;
    }

    render() {
        const { ctx, model, cellSize } = this;
        const snakeBody = this.model.snake.body;

        snakeBody.forEach((part, index) => {
            const img = this.getBodyImageForSegment(index, snakeBody);
            ctx.drawImage(
                img,
                part.x * cellSize,
                part.y * cellSize,
                cellSize,
                cellSize
            );
        });
    }
}
