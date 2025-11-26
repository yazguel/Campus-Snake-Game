import { Snake } from './Snake.js';
import { Food } from './Food.js';

// Das Board verwaltet die Spielwelt, die Schlange und das Essen
export class Board {
    constructor(rows = 20, cols = 20) {
        this.rows = rows;
        this.cols = cols;
        // Speichert die Koordinaten aller unpassierbaren Objekte
        this.obstacles = this.defineObstacles('mensa'); 
        this.reset();
    }

    // Definiert die statischen Hindernisse basierend auf allen genannten Eckpunkten
    defineObstacles(hintergrund) {
        const obs = [];

        // Funktion zum Hinzufügen eines rechteckigen Bereichs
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

        const mensaRect = [
            [1, 1, 20, 3],      // Essensausgabe: (1, 1) und (20, 3)
            [3, 6, 9, 9],       // Salatbar: (3, 6) und (9, 9)
            [16, 7, 18, 13],    // Kasse: (16, 7) und (18, 13)
            [17, 14, 17, 14],   // Kassenstuhl
            [1, 11, 6, 12],     // Theke: (1, 11) und (6, 12)
            [3, 17, 6, 20],     // Tisch links: (3, 17) und (8, 20)
            [11, 17, 18, 20]    // Tisch rechts: (11, 17) und (16, 20)
        ]

        const bibRect = [
            [1, 1, 20, 2],      
            [13, 4, 16, 9],     
            [6, 9, 8, 11],      
            [3, 10, 4, 12],    
            [7, 13, 8, 14],   
            [14, 14, 15, 15],  
            [17, 13, 18, 15],  
            [1, 18, 8, 20],     
            [13, 18, 20, 20]    
        ]
        
        let rectArray = mensaRect;
        if (hintergrund === 'bib') {
            rectArray = bibRect;
        }

        for (let x = 0; x < rectArray.length; x++) {  
            addRect(rectArray[x][0], rectArray[x][1], rectArray[x][2], rectArray[x][3]);
        }

        // Startposition für Schlange (außerhalb aller Hindernisse)
        this.initialSnakeX = 10;
        this.initialSnakeY = 10; 

        return obs;
    }

    // Setzt den Spielzustand zurück
   reset() {
    const startLength = 3; // gewünschte Anfangslänge

    this.snake = new Snake(this.initialSnakeX, this.initialSnakeY, startLength); 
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

    // Aktuelle Kopfposition
    const head = this.snake.getHead();

    // Richtung, in die sie als nächstes laufen wird
    const dir = this.snake.nextDirection || this.snake.direction;

    // Nächste Kopfposition nur berechnen, noch NICHT bewegen
    const nextHead = { x: head.x, y: head.y };

    switch (dir) {
        case 'up':    nextHead.y--; break;
        case 'down':  nextHead.y++; break;
        case 'left':  nextHead.x--; break;
        case 'right': nextHead.x++; break;
    }

    // 1. Kollision mit Wänden prüfen
    if (
        nextHead.x < 0 ||
        nextHead.x >= this.cols ||
        nextHead.y < 0 ||
        nextHead.y >= this.rows
    ) {
        this.gameOver = true;
        return;
    }

    // 2. Kollision mit sich selbst prüfen
    if (this.snake.body.some(part => part.x === nextHead.x && part.y === nextHead.y)) {
        this.gameOver = true;
        return;
    }

    // 3. Kollision mit Hindernissen prüfen
    if (this.isObstacle(nextHead)) {
        this.gameOver = true;
        return;
    }

    // 🚶‍♂️ Ab hier wissen wir: der Zug ist sicher → jetzt wirklich bewegen
    const newHead = this.snake.move(); // fügt den Kopf vorne hinzu

    // 4. Essen gefangen?
    const foodPos = this.food.getPosition();
    if (newHead.x === foodPos.x && newHead.y === foodPos.y) {
        // Wachsen: nicht schrumpfen
        this.spawnFood();
    } else {
        // Normaler Zug: Schwanz entfernen, Länge bleibt gleich
        this.snake.shrink();
    }
}



    // Leitet die Richtungsänderung an die Schlange weiter
    changeDirection(newDir) {
        this.snake.changeDirection(newDir);
    }
}