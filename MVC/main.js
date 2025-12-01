import { GameView } from './view/GameView.js';
import { MainController } from './controller/MainController.js';
import { GameController } from './controller/GameController.js';
import { Board } from './model/Board.js';

const canvas = document.getElementById('gameCanvas');
const model = new Board();
const view = new GameView(canvas, model);
const controller = new MainController(model, view);
const gameController = controller.gameController;
window.gameController = gameController;

model.onWin = () => {
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('win-screen').classList.add('active');
};

model.onGameOver = () => {
    const finalScoreElement = document.getElementById('final-score');
    if (finalScoreElement) {
        finalScoreElement.textContent = model.score;
    }
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('game-over-screen').classList.add('active');
};


controller.start();

document.addEventListener('DOMContentLoaded', () => {
    const resumeButton = document.getElementById('resume-button');
    const restartButton = document.getElementById('restart-button');
    const pauseBackToMenuButton = document.getElementById('pause-back-to-menu-button');
    const levelSelectMenu = document.getElementById('level-select-menu');
    const mainMenu = document.getElementById('main-menu');

    function showScreen(screenToShow) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        screenToShow.classList.add('active');
    }

    if (resumeButton) {
        resumeButton.addEventListener('click', () => {
            gameController.resume();
        });
    }

    if (restartButton) {
        restartButton.addEventListener('click', () => {
            gameController.restart();
        });
    }

    if (pauseBackToMenuButton) {
        pauseBackToMenuButton.addEventListener('click', () => {
            gameController.stop();
            const gameContainer = document.getElementById('game-container');
            if (gameContainer) {
                gameContainer.style.backgroundImage = '';
            }
            showScreen(mainMenu);
        });
    }

    const gameOverRestartButton = document.getElementById('game-over-restart-button');
    const gameOverMenuButton = document.getElementById('game-over-menu-button');

    if (gameOverRestartButton) {
        gameOverRestartButton.addEventListener('click', () => {
            gameController.stop();
            gameController.start(gameController.currentLevelIndex);
            showScreen(document.getElementById('game-screen'));
        });
    }

    if (gameOverMenuButton) {
        gameOverMenuButton.addEventListener('click', () => {
            gameController.stop();
            const gameContainer = document.getElementById('game-container');
            if (gameContainer) {
                gameContainer.style.backgroundImage = '';
            }
            showScreen(mainMenu);
        });
    }
});

