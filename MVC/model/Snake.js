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

    changeDirection(newDir) {
        const opposites = {
            'up': 'down',
            'down': 'up',
            'left': 'right',
            'right': 'left'
        };

        if (opposites[newDir] !== this.direction) {
            this.nextDirection = newDir;
        }
    }

    // Bewegt die Schlange um einen Schritt
    move() {
        this.direction = this.nextDirection;

        const head = { ...this.getHead() };

        // Berechnung der neuen Kopfposition
        switch (this.direction) {
            case 'up': head.y--; break;
            case 'down': head.y++; break;
            case 'left': head.x--; break;
            case 'right': head.x++; break;
        }

        // Neuen Kopf hinzufügen
        this.body.unshift(head);

        // Schwanz wird im Board.js entfernt, wenn kein Essen gefangen wurde
        return head;
    }

    // Entfernt letzts Segment
    shrink() {
        this.body.pop();
    }

    // Prüft, ob Position von der Schlange besetzt ist
    isOnSnake(pos) {
        // Board prüft auf Kollision mit Kopf
        return this.body.some(part => part.x === pos.x && part.y === pos.y);
    }
}
