import { Snake } from './Snake.js';
import { Food } from './Food.js';

export class Board {
    constructor(rows = 20, cols = 20) {
        this.rows = rows;
        this.cols = cols;
        this.reset();
    }

    // Setzt Spielzustand zurück
    reset() {
        this.snake = new Snake(10, 10);
        this.food = this.spawnFood();
        this.gameOver = false;
    }

    // Platziert Essen an zufälligen, freien Position
    spawnFood() {
        let newPos;
        do {
            newPos = {
                x: Math.floor(Math.random() * this.cols),
                y: Math.floor(Math.random() * this.rows)
            };
        } while (this.snake.isOnSnake(newPos)); 

        if (this.food) {
            this.food.setPosition(newPos);
        } else {
            return new Food(newPos);
        }
        return this.food;
    }

    // Aktualisiert den Spielzustand
    update() {
        if (this.gameOver) return;

        const newHead = this.snake.move();

        // Kollision mit Wänden prüfen
        if (newHead.x < 0 || newHead.x >= this.cols || newHead.y < 0 || newHead.y >= this.rows) {
            this.gameOver = true;
            return;
        }

        // Kollision mit sich selbst prüfen
        if (this.snake.body.slice(1).some(part => part.x === newHead.x && part.y === newHead.y)) {
            this.gameOver = true;
            return;
        }

        // Essen gefangen?
        const foodPos = this.food.getPosition();
        if (newHead.x === foodPos.x && newHead.y === foodPos.y) {
            this.spawnFood(); // Neues Essen, Schlange wächst
        } else {
            this.snake.shrink(); // Normaler Zug, Schwanz entfernen
        }
    }

    // Leitet Richtungsänderung an die Schlange weiter
    changeDirection(newDir) {
        this.snake.changeDirection(newDir);
    }
}