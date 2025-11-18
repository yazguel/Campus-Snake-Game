export class GameModel {
    constructor(rows = 20, cols = 20) {
        this.rows = rows;
        this.cols = cols;
        this.reset();
    }

    // Setzt den Spielzustand zurück
    reset() {
        this.snake = [{ x: 10, y: 10 }];
        this.direction = 'right';
        this.nextDirection = 'right';
        this.food = this.spawnFood();
        this.gameOver = false;
    }

    // Platziert das Essen an einer freien Position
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

    // Prüft, ob eine Position von der Schlange besetzt ist
    isOnSnake(pos) {
        return this.snake.some(part => part.x === pos.x && part.y === pos.y);
    }

    // Aktualisiert den Spielzustand pro Tick
    update() {
        if (this.gameOver) return;

        this.direction = this.nextDirection;

        const head = { ...this.snake[0] };

        // Bewegung des Kopfes
        switch (this.direction) {
            case 'up': head.y--; break;
            case 'down': head.y++; break;
            case 'left': head.x--; break;
            case 'right': head.x++; break;
        }

        // Kollision mit Wänden prüfen
        if (head.x < 0 || head.x >= this.cols || head.y < 0 || head.y >= this.rows) {
            this.gameOver = true;
            return;
        }

        // Kollision mit sich selbst prüfen
        if (this.isOnSnake(head)) {
            this.gameOver = true;
            return;
        }

        // Neuen Kopf hinzufügen
        this.snake.unshift(head);

        // Essen gefangen?
        if (head.x === this.food.x && head.y === this.food.y) {
            this.food = this.spawnFood(); 
        } else {
            this.snake.pop(); // Schwanz entfernen
        }
    }

    // Ändert die Richtung (verhindert Umkehr)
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