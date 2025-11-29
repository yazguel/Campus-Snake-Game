import { GameView } from './view/GameView.js';
import { MainController } from './controller/MainController.js';
import { GameController } from './controller/GameController.js';
import { Board } from './model/Board.js';

const canvas = document.getElementById('gameCanvas');
const model = new Board();
const view = new GameView(canvas, model); // View setzt Level-Change-Callback im Model
const controller = new MainController(model, view);
const gameController = new GameController(model, view);

//Gewonnen-Callback setzen
model.onWin = () => {
    // Nur die Screens umschalten, das Spiel ist sowieso auf gameOver = true
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('win-screen').classList.add('active');
};


// Startet den Controller
controller.start();
// Druck "1" oder Leertaste für Level 1, "2" für Level 2, "3" für Level 3
