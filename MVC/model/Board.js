import { Snake } from './Snake.js';
import { Food } from './Food.js';
import { getLevelDataByIndex, getNumberOfLevels } from './LevelManager.js';

// Board verwaltet die Spielwelt, die Schlange und das Essen
export class Board {
    constructor() {
        this.rows = 20;
        this.cols = 20;
        this.currentLevelIndex = 0;
        this.maxLevelCount = getNumberOfLevels();

        this.obstacles = [];
        this.backgroundAsset = '';

        this.score = 0; //Eigenschaft vom Score
        this.onWin = null;

        // Callback-Funktion, die die View aufruft, wenn das Level-Asset geladen wurde
        this.onLevelChange = (assetName) => { };
        //this.loadLevel(0);
    }

    // Funktion zum Laden des aktuellen Levels
    loadLevel(levelIndex) {
        const levelData = getLevelDataByIndex(levelIndex);

        if (!levelData) {
            console.error(`Level-Daten für Index ${levelIndex} nicht gefunden.`);
            this.currentLevelIndex = 0;
            return this.loadLevel(this.currentLevelIndex);
        }

        this.currentLevelIndex = levelIndex;

        this.obstacles = levelData.obstacles;
        this.initialSnakeX = levelData.initialSnakeX;
        this.initialSnakeY = levelData.initialSnakeY;
        this.backgroundAsset = levelData.background;
        this.speed = levelData.speed;

        this.onLevelChange(this.backgroundAsset);
        this.reset();
    }

    // Setzt den Spielzustand zurück
    reset() {
        // INSTANZIIERT die importierte Snake-Klasse
        const startLength = 3; // gewünschte Anfangslänge

        this.snake = new Snake(this.initialSnakeX, this.initialSnakeY, startLength);
        this.food = this.spawnFood();
        this.gameOver = false;

        this.score = 0; //Score Initialisieren
    }

    // Methode zum Wechseln des Levels
    nextLevel() {
        this.currentLevelIndex = (this.currentLevelIndex + 1) % this.maxLevelCount;
        this.loadLevel(this.currentLevelIndex);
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
            case 'up': nextHead.y--; break;
            case 'down': nextHead.y++; break;
            case 'left': nextHead.x--; break;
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

        // Ab hier wissen wir: der Zug ist sicher => jetzt wirklich bewegen
        const newHead = this.snake.move(); // fügt den Kopf vorne hinzu

        // 4. Essen gefangen?
        const foodPos = this.food.getPosition();
        if (newHead.x === foodPos.x && newHead.y === foodPos.y) {
            
            this.score++;

            // Level geschafft ab 10 Credits
            if (this.score >= 10){
                this.gameOver = true;
                if (this.onWin){
                    this.onWin(); //Gewinn-Bildschirm wird angezeigt
                }
                return;
            }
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

    currentSpeed() {
        return this.speed;
    }

}