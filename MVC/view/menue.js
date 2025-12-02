// MenuView.js
export class menue {
    constructor(model) {
        this.model = model;
        this.scoreElement = document.getElementById("scoreDisplay");
    }

    render() {
        if (!this.scoreElement) return;
        this.scoreElement.textContent = "CREDITS: " + this.model.score;
    }
}
