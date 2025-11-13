export class GameModel {
    constructor(rows = 20, cols = 20) {
        this.rows = rows;
        this.cols = cols;
        this.reset();
    }

    reset() {
        this.snake = [{ x: 10, y: 10 }];
        this.direction = 'right';
        this.nextDirection = 'right';
        this.food = this.spawnFood();
        this.gameOver = false;
    }

    spawnFood() {
        let newFood;
        do {
            newFood = {
                x: Math.floor(Math.random() * this.cols),
                y: Math.floor(Math.random() * this.rows)
            };
        } while (this.isOnSnake(newFood));
        return newFood;
    }

    isOnSnake(pos) {
        return this.snake.some(part => part.x === pos.x && part.y === pos.y);
    }

    update() {
        if (this.gameOver) return;

        this.direction = this.nextDirection;

        const head = { ...this.snake[0] };

        // Bewegung
        switch (this.direction) {
            case 'up': head.y--; break;
            case 'down': head.y++; break;
            case 'left': head.x--; break;
            case 'right': head.x++; break;
        }

        // Kollision mit Wänden
        if (head.x < 0 || head.x >= this.cols || head.y < 0 || head.y >= this.rows) {
            this.gameOver = true;
            return;
        }

        // Kollision mit sich selbst
        if (this.isOnSnake(head)) {
            this.gameOver = true;
            return;
        }

        this.snake.unshift(head);

        // Essen gefangen?
        if (head.x === this.food.x && head.y === this.food.y) {
            this.food = this.spawnFood();
        } else {
            this.snake.pop();
        }
    }

    changeDirection(newDir) {
        const opposites = {
            'up': 'down',
            'down': 'up',
            'left': 'right',
            'right': 'left'
        };

        if (opposites[newDir] !== this.direction) {
            this.nextDirection = newDir;
        }
    }
}
