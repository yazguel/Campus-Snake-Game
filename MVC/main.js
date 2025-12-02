import { BoardView } from './view/BoardView.js';
import { MainController } from './controller/MainController.js';
import { GameController } from './controller/GameController.js';
import { Board } from './model/Board.js';

//Freigeschaltete Level laden oder auf 1 setzen
const saved = localStorage.getItem('unlockedMaxLevel');
window.unlockedMaxLevel = saved ? Math.max(1, parseInt(saved, 10) || 1) : 1;

const canvas = document.getElementById('gameCanvas');
const model = new Board();
const view = new BoardView(canvas, model);
const controller = new MainController(model, view);
const gameController = controller.gameController;
window.gameController = gameController;

// Wird vom Board aufgerufen, wenn ein Level gewonnen wurde
model.onWin = () => {
    // aktuelles Level (Board.currentLevelIndex ist 0-basiert)
    const currentLevelNumber = model.currentLevelIndex + 1;
    const nextLevelNumber = currentLevelNumber + 1;

    // ggf. nächstes Level freischalten
    if (nextLevelNumber <= model.maxLevelCount) {
        if (!window.unlockedMaxLevel || window.unlockedMaxLevel < nextLevelNumber) {
            window.unlockedMaxLevel = nextLevelNumber;
            localStorage.setItem('unlockedMaxLevel', String(window.unlockedMaxLevel));
        }
    }

    // Win-Screen anzeigen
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
    const pauseBtn = document.getElementById('pause-btn');
    const levelSelectMenu = document.getElementById('level-select-menu');
    const mainMenu = document.getElementById('main-menu');
    const winNextButton = document.getElementById('win-next-level');
    const winBackButton = document.getElementById('win-back');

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
            showScreen(document.getElementById('game-screen'));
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

   if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
            if (gameController.model.snake && !gameController.model.gameOver) {
                const isPaused = gameController.model.togglePause();
                gameController.showPauseMenu(isPaused);
            }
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
        gameController.stop();
        if (gameOverMenuButton) {
            gameOverMenuButton.addEventListener('click', () => {
                const gameContainer = document.getElementById('game-container');
                if (gameContainer) {
                    gameContainer.style.backgroundImage = '';
                }
                showScreen(mainMenu);
            });
        }
    }

    // 🟢 Weiter-Button im Win-Screen
    if (winNextButton) {
        winNextButton.addEventListener('click', () => {
            const currentLevelNumber = model.currentLevelIndex + 1;
            const nextLevelNumber = currentLevelNumber + 1;

            // gibt es überhaupt ein nächstes Level?
            if (nextLevelNumber <= model.maxLevelCount &&
                nextLevelNumber <= window.unlockedMaxLevel) {

                gameController.stop();
                gameController.start(nextLevelNumber);
                showScreen(document.getElementById('game-screen'));
            } else {
                // kein nächstes Level -> zurück zur Level-Auswahl
                showScreen(levelSelectMenu);
            }
        });
    }

    // Falls du „Zurück zum Menü“ vom Win-Screen lieber hier handeln willst:
    if (winBackButton) {
        winBackButton.addEventListener('click', () => {
            showScreen(levelSelectMenu);
        });
    }
});
