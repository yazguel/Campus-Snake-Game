import { GameModel } from './model/GameModel.js';
import { GameView } from './view/GameView.js';
import { GameController } from './controller/GameController.js';

const canvas = document.getElementById('gameCanvas');
const model = new GameModel();
const view = new GameView(canvas, model);
const controller = new GameController(model, view);

// Startet den Controller
controller.start();