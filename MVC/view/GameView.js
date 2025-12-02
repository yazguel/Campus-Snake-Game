/*export class GameView {
    constructor(canvas, model) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.model = model;
        this.cellSize = canvas.width / model.cols;

        // Hintergrund
        this.backgroundImage = new Image();

        // View registriert als Level-Change-Listener im Model
        model.onLevelChange = (assetPath) => this.loadBackground(assetPath);

        // Initiales Laden des Hintergrunds (wird durch reset() in Board aufgerufen)
        this.loadBackground(model.backgroundAsset);


        // Köpfe in 4 Richtungen
        this.snakeHeadRight = new Image();
        this.snakeHeadRight.src = 'assets/snake/Snake-Head-rechts.png';

        this.snakeHeadLeft = new Image();
        this.snakeHeadLeft.src = 'assets/snake/Snake-Head-links.png';

        this.snakeHeadUp = new Image();
        this.snakeHeadUp.src = 'assets/snake/Snake-Head-Up.png';

        this.snakeHeadDown = new Image();
        this.snakeHeadDown.src = 'assets/snake/Snake-Head-down.png';

        // Gerade Körperteile
        this.bodyHorizontal = new Image();
        this.bodyHorizontal.src = 'assets/snake/Snake-Body-horizontal.png';

        this.bodyVertical = new Image();
        this.bodyVertical.src = 'assets/snake/Snake-Body-vertikal.png';

        // Knicke
        this.bodyKnickTopLeft = new Image();
        this.bodyKnickTopLeft.src = 'assets/snake/Snake-Body-Knick-top-links.png';

        this.bodyKnickTopRight = new Image();
        this.bodyKnickTopRight.src = 'assets/snake/Snake-Body-Knick-top-rechts.png';

        this.bodyKnickBottomLeft = new Image();
        this.bodyKnickBottomLeft.src = 'assets/snake/Snake-Body-Knick-bottom-links.png';

        this.bodyKnickBottomRight = new Image();
        this.bodyKnickBottomRight.src = 'assets/snake/Snake-Body-Knick-bottom-rechts.png';

        // Tail in 4 Richtungen
        this.tailUp = new Image();
        this.tailUp.src = 'assets/snake/Snake-Body-Tail-down.png';

        this.tailDown = new Image();
        this.tailDown.src = 'assets/snake/Snake-Body-Tail-up.png';

        this.tailLeft = new Image();
        this.tailLeft.src = 'assets/snake/Snake-Body-Tail-links.png';

        this.tailRight = new Image();
        this.tailRight.src = 'assets/snake/Snake-Body-Tail-rechts.png';

        // Food
        this.foodImage = new Image();
        this.foodImage.src = 'assets/snake/snake-futter.png';

        const onImageLoad = () => this.render();
        this.backgroundImage.onload = onImageLoad;
        this.snakeHeadRight.onload = onImageLoad;
        this.snakeHeadLeft.onload = onImageLoad;
        this.snakeHeadUp.onload = onImageLoad;
        this.snakeHeadDown.onload = onImageLoad;
        this.bodyHorizontal.onload = onImageLoad;
        this.bodyVertical.onload = onImageLoad;
        this.bodyKnickTopLeft.onload = onImageLoad;
        this.bodyKnickTopRight.onload = onImageLoad;
        this.bodyKnickBottomLeft.onload = onImageLoad;
        this.bodyKnickBottomRight.onload = onImageLoad;
        this.tailUp.onload = onImageLoad;
        this.tailDown.onload = onImageLoad;
        this.tailLeft.onload = onImageLoad;
        this.tailRight.onload = onImageLoad;
        this.foodImage.onload = onImageLoad;
    }

    // Hintergrundbild nur bei Level-Wechsel laden
    loadBackground(assetName) {
        const assetPath = `assets/${assetName}`;

        // Nur neu laden, wenn sich der Pfad geändert hat
        if (this.backgroundImage.src.endsWith(assetPath)) {
            return;
        }

        this.backgroundImage.src = assetPath;

        // Bild ist geladen -> dann gezeichnet
        this.backgroundImage.onload = () => {
            // Nach dem Laden einmal neu rendern, falls das Spiel schon läuft
            this.render();
        };
    }


    // dx,dy -> 'up' | 'down' | 'left' | 'right'
    getDir(dx, dy) {
        if (dx === 1 && dy === 0) return 'right';
        if (dx === -1 && dy === 0) return 'left';
        if (dx === 0 && dy === 1) return 'down';
        if (dx === 0 && dy === -1) return 'up';
        return null;
    }

    getBodyImageForSegment(index, snakeBody) {
        const lastIndex = snakeBody.length - 1;
        const part = snakeBody[index];

        // 🟢 Kopf
        if (index === 0) {
            // Richtung aus dem Model nehmen (Snake.direction)
            const dir = this.model.snake.direction;

            switch (dir) {
                case 'up': return this.snakeHeadUp;
                case 'down': return this.snakeHeadDown;
                case 'left': return this.snakeHeadLeft;
                case 'right': return this.snakeHeadRight;
                default: return this.snakeHeadRight;
            }
        }

        // Schwanz: Richtung = zeigt auf das Segment davor
        if (index === lastIndex) {
            const prev = snakeBody[index - 1];
            const dx = prev.x - part.x;
            const dy = prev.y - part.y;
            const dir = this.getDir(dx, dy);

            switch (dir) {
                case 'up': return this.tailUp;
                case 'down': return this.tailDown;
                case 'left': return this.tailLeft;
                case 'right': return this.tailRight;
                default: return this.tailRight;
            }
        }

        // 🧩 Mittleres Segment: schaue auf vorheriges und nächstes
        const prev = snakeBody[index - 1]; // näher am Kopf
        const next = snakeBody[index + 1]; // näher am Schwanz

        const dirToPrev = this.getDir(prev.x - part.x, prev.y - part.y);
        const dirToNext = this.getDir(next.x - part.x, next.y - part.y);

        // Gerade horizontal
        if (
            (dirToPrev === 'left' && dirToNext === 'right') ||
            (dirToPrev === 'right' && dirToNext === 'left')
        ) {
            return this.bodyHorizontal;
        }

        // Gerade vertikal
        if (
            (dirToPrev === 'up' && dirToNext === 'down') ||
            (dirToPrev === 'down' && dirToNext === 'up')
        ) {
            return this.bodyVertical;
        }

        // Ecke
        const pair = `${dirToPrev}-${dirToNext}`;

        switch (pair) {
            // oben-links
            case 'up-left':
            case 'left-up':
                return this.bodyKnickTopLeft;

            // oben-rechts
            case 'up-right':
            case 'right-up':
                return this.bodyKnickTopRight;

            // unten-links
            case 'down-left':
            case 'left-down':
                return this.bodyKnickBottomLeft;

            // unten-rechts
            case 'down-right':
            case 'right-down':
                return this.bodyKnickBottomRight;
        }

        // Fallback
        return this.bodyHorizontal;
    }

    render() {
        // Punktestand aktualisieren
        document.getElementById("scoreDisplay").textContent =
        "CREDITS: " + this.model.score;

        // Canvas-Kontext & Model-Referenz
        const { ctx, model, cellSize } = this;

        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Hintergrund - nur rendern wenn snake existiert (Spiel gestartet)
        if (!model.snake) {
            return; // Spiel noch nicht gestartet, nichts rendern
        }

        // Hintergrund
        if (this.backgroundImage.complete && this.backgroundImage.naturalWidth > 0) {
            ctx.drawImage(this.backgroundImage, 0, 0, this.canvas.width, this.canvas.height);
        } else {
            ctx.fillStyle = 'gray';
            ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }

        const snakeBody = model.snake.body;

        // Schlange zeichnen mit passenden Sprites
        snakeBody.forEach((part, index) => {
            const img = this.getBodyImageForSegment(index, snakeBody);
            ctx.drawImage(
                img,
                part.x * cellSize,
                part.y * cellSize,
                cellSize,
                cellSize
            );
        });

        // Food
        const foodPos = model.food.getPosition();
        ctx.drawImage(
            this.foodImage,
            foodPos.x * cellSize,
            foodPos.y * cellSize,
            cellSize,
            cellSize
        );
    }
}*/