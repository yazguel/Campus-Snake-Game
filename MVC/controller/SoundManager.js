export class SoundManager {
    constructor() {
        this.sounds = {
            eat: new Audio('../sounds/eat-323883.mp3'),
            win: new Audio('../sounds/success-videogame-sfx-423626.mp3'),
            lose: new Audio('../sounds/marimba-lose-250960.mp3')
        };

        
        Object.values(this.sounds).forEach(sound => {
            sound.preload = 'auto';
        });
    }

    play(name) {
        const sound = this.sounds[name];
        if (!sound) return;

        sound.currentTime = 0; // mehrfach hintereinander abspielbar
        sound.play();
    }
}
