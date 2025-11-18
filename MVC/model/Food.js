// verwaltet Position des Essens
export class Food {
    constructor(pos) {
        this.position = pos;
    }

    // holt Position des Essens
    getPosition() {
        return this.position;
    }

    // Essen wird auf neue Position gesetzt
    setPosition(newPos) {
        this.position = newPos;
    }
}