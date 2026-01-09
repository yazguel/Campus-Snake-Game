export class Snake {
    constructor(initialX, initialY, initialLength = 3) {
        // Schlange mit mehreren Segmenten
        this.body = [];

        // Horizontal nach links wachsend: Kopf rechts, Schwanz links
        for (let i = 0; i < initialLength; i++) {
            this.body.push({
                x: initialX - i,
                y: initialY
            });
        }

        this.direction = 'right';
        this.nextDirection = 'right';
    }

    getHead() {
        return this.body[0];
    }
}