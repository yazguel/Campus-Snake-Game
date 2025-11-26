import { Level1 } from './levels/Level1.js';
import { Level2 } from './levels/Level2.js';
import { Level3 } from './levels/Level3.js';

// Index: Level-Module
const ALL_LEVELS = [Level1, Level2, Level3];


// Konvertiert rechteckige Level-Daten in ein Array von 0-basierten (x, y) Koordinaten
function processObstacleData(obstacleRects) {
    const obs = [];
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

    obstacleRects.forEach(rect => addRect(rect.col1, rect.row1, rect.col2, rect.row2));
    return obs;
}

/**
 * Gibt die verarbeiteten, spielfertigen Daten für den Level-Index zurüc.
 * @param {number} index - Der Index (0-basiert) des Levels.
 */
export function getLevelDataByIndex(index) {
    const level = ALL_LEVELS[index];
    if (!level) return null;
    
    return {
        // rechteckige Daten werden hier in tatsächlichen Koordinaten umgewandelt
        obstacles: processObstacleData(level.rectObstacles),
        initialSnakeX: level.initialSnakeX - 1,
        initialSnakeY: level.initialSnakeY - 1,
        background: level.background,
        key: level.key,
        speed: level.speed
    };
}

// Gibt die Gesamtzahl der verfügbaren Level zurück
export function getNumberOfLevels() {
    return ALL_LEVELS.length;
}