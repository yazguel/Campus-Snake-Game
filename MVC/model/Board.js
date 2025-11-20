import { Snake } from './Snake.js';
import { Food } from './Food.js';

// Das Board verwaltet die Spielwelt, die Schlange und das Essen
export class Board {
    constructor(rows = 20, cols = 20) {
        this.rows = rows;
        this.cols = cols;
        // Speichert die Koordinaten aller unpassierbaren Objekte
        this.obstacles = this.defineObstacles(); 
        this.reset();
    }

    // Definiert die statischen Hindernisse basierend auf allen genannten Eckpunkten
    defineObstacles() {
        const obs = [];

        // Funktion zum Hinzufügen eines rechteckigen Bereichs (Eingabe: 1-basiert)
        const addRect = (col1, row1, col2, row2) => {
            // Konvertierung von 1-basierten Koordinaten zu 0-basierten (x, y)
            const startX = Math.min(col1, col2) - 1;
            const endX = Math.max(col1, col2) - 1;
            const startY = Math.min(row1, row2) - 1;
            const endY = Math.max(row1, row2) - 1;

            for (let x = startX; x <= endX; x++) {
                for (let y = startY; y <= endY; y++) {
                    obs.push({ x: x, y: y });
                }
            }
        };

        // *************** HINDERNISSE: OBERE HÄLFTE ***************
        
        // 1. Oberer Riegel: (1, 1) und (20, 3)
        addRect(1, 1, 20, 3); 

        // 2. Rechteck Mitte links oben: (3, 6) und (9, 9)
        addRect(3, 6, 9, 9); 
        
        // 3. Rechteck Mitte rechts oben: (16, 7) und (18, 13)
        addRect(16, 7, 18, 13);
        
        // 4. Schmaler Riegel links (Mitte): (1, 11) und (6, 12)
        addRect(1, 11, 6, 12); 

        // *************** HINDERNISSE: UNTERE HÄLFTE ***************

        // 5. Rechteck unten links: (3, 17) und (8, 20)
        addRect(3, 17, 8, 20); 
        
        // 6. Rechteck unten rechts: (11, 17) und (16, 20)
        addRect(11, 17, 16, 20);

        // 7. Einzelner Punkt (von früher): (14, 17) -> x=13, y=16
        // Der Punkt liegt teilweise im Rechteck unten rechts, aber wir fügen ihn trotzdem hinzu.
        obs.push({ x: 13, y: 16 });

        // Füge eine logische Startposition für die Schlange hinzu (außerhalb aller Hindernisse)
        this.initialSnakeX = 10;
        this.initialSnakeY = 10; 

        return obs;
    }

    // Setzt den Spielzustand zurück
    reset() {
        // Startposition der Schlange
        this.snake = new Snake(this.initialSnakeX, this.initialSnakeY); 
        this.food = this.spawnFood();
        this.gameOver = false;
    }

    // Prüft, ob eine Position ein Hindernis ist
    isObstacle(pos) {
        return this.obstacles.some(obs => obs.x === pos.x && obs.y === pos.y);
    }
    
    // Platziert das Essen an einer zufälligen, freien Position
    spawnFood() {
        let newPos;
        do {
            newPos = {
                x: Math.floor(Math.random() * this.cols),
                y: Math.floor(Math.random() * this.rows)
            };
        } while (this.snake.isOnSnake(newPos) || this.isObstacle(newPos)); 

        if (this.food) {
            this.food.setPosition(newPos);
        } else {
            return new Food(newPos);
        }
        return this.food;
    }

    // Aktualisiert den Spielzustand pro Tick
    update() {
        if (this.gameOver) return;

        const newHead = this.snake.move();

        // 1. Kollision mit Wänden prüfen
        if (newHead.x < 0 || newHead.x >= this.cols || newHead.y < 0 || newHead.y >= this.rows) {
            this.gameOver = true;
            return;
        }

        // 2. Kollision mit sich selbst prüfen
        if (this.snake.body.slice(1).some(part => part.x === newHead.x && part.y === newHead.y)) {
            this.gameOver = true;
            return;
        }
        
        // 3. Kollision mit Hindernissen prüfen
        if (this.isObstacle(newHead)) {
            this.gameOver = true;
            return;
        }

        // 4. Essen gefangen?
        const foodPos = this.food.getPosition();
        if (newHead.x === foodPos.x && newHead.y === foodPos.y) {
            this.spawnFood(); 
        } else {
            this.snake.shrink(); 
        }
    }

    // Leitet die Richtungsänderung an die Schlange weiter
    changeDirection(newDir) {
        this.snake.changeDirection(newDir);
    }
}