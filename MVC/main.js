import { Board } from './model/Board.js';
import { GameView } from './view/GameView.js';
import { GameController } from './controller/GameController.js';

const canvas = document.getElementById('gameCanvas');
const model = new Board();
const view = new GameView(canvas, model);
const controller = new GameController(model, view);

// Startet den Controller
controller.start();