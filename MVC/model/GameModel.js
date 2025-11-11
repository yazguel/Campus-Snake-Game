export class GameModel {
    //kennt den Zustand des Spiels
    constructor(rows = 20, cols = 20) {
        this.rows = rows;
        this.cols = cols;
        this.reset();
    }

    reset() {
        this.snake = [{ x: 10, y: 10 }];
        this.direction = 'right';
        this.food = { x: 5, y: 5 };
        this.gameOver = false;
    }

    update() {
    // Bewegung
    }

    changeDirection(newDir) {
        this.direction = newDir;
    }
}
