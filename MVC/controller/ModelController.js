import { Snake } from '../model/Snake.js';
import { Food } from '../model/Food.js';
import { getLevelDataByIndex, getNumberOfLevels } from '../model/LevelManager.js';

export class ModelController {
    constructor() {
        this.boardCols = 20; this.boardRows = 20;
        this.snake = null;
        this.food = null;

        this.currentLevelIndex = 0;
        this.maxLevelCount = getNumberOfLevels();

        this.obstacles = [];
        this.backgroundAsset = '';

        this.initialSnakeX = 0;
        this.initialSnakeY = 0;
        this.speed = 0;

        this.score = 0;
        this.onLevelChange = (assetName) => { };
    }

    // Lädt Level-Daten (nur Daten, keine Spiellogik)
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
    }

    // Prüft, ob eine Position ein Hindernis ist
    isObstacle(pos) {
        return this.obstacles.some(obs => obs.x === pos.x && obs.y === pos.y);
    }

    // Factory-Methoden für Objekte
    createNewSnake(x, y, length) {
        this.snake = new Snake(x, y, length);
    }

    changeDirection(newDir) {
        const opposites = {
            'up': 'down',
            'down': 'up',
            'left': 'right',
            'right': 'left'
        };

        if (opposites[newDir] !== this.snake.direction) {
            this.snake.nextDirection = newDir;
        }
    }

    // Bewegt die Schlange um einen Schritt
    moveSnake() {
        this.snake.direction = this.snake.nextDirection;
        const head = { ...this.snake.getHead() };

        // Berechnung der neuen Kopfposition
        switch (this.snake.direction) {
            case 'up': head.y--; break;
            case 'down': head.y++; break;
            case 'left': head.x--; break;
            case 'right': head.x++; break;
        }

        // Neuen Kopf hinzufügen
        this.snake.body.unshift(head);

        return head;
    }

    // Entfernt letzts Segment
    shrinkSnake() {
        this.snake.body.pop();
    }

    // Prüft, ob Position von der Schlange besetzt ist
    isOnSnake(pos) {
        return this.snake.body.some(part => part.x === pos.x && part.y === pos.y);
    }

    createNewFood(pos) {
        this.food = new Food(pos);
    }

    setFoodPosition(newPos) {
        this.food.position = newPos;
    }

    // Platziert das Essen an einer zufälligen, freien Position
    spawnFood() {
        let newPos;
        do {
            newPos = {
                x: Math.floor(Math.random() * this.boardCols),
                y: Math.floor(Math.random() * this.boardRows)
            };
        } while (
            this.isOnSnake(newPos) || 
            this.isObstacle(newPos)
        );

        if (this.food) {
            this.setFoodPosition(newPos);
        } else {
            this.createNewFood(newPos);
        }
    }
}