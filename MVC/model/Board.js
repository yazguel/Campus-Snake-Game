import { Snake } from './Snake.js';
import { Food } from './Food.js';
import { getLevelDataByIndex, getNumberOfLevels } from './LevelManager.js';

export class Board {
    constructor() {
        this.rows = 20;
        this.cols = 20;
        this.currentLevelIndex = 0;
        this.maxLevelCount = getNumberOfLevels();

        this.obstacles = [];
        this.backgroundAsset = '';

        this.score = 0;
        this.onWin = null;
        this.onGameOver = null;
        this.paused = false;
        this.gameOver = false;
        this.gameOverTriggered = false;

        this.snake = null;
        this.food = null;

        this.initialSnakeX = 0;
        this.initialSnakeY = 0;
        this.speed = 180;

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
    createSnake(x, y, length) {
        return new Snake(x, y, length);
    }

    createFood(pos) {
        return new Food(pos);
    }
}