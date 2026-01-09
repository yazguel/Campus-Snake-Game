export class SoundManager {
    constructor() {
        this.sounds = {
            eat: new Audio('./assets/sounds/eat-323883.mp3'),
            win: new Audio('./assets/sounds/success-videogame-sfx.mp3'),
            lose: new Audio('./assets/sounds/marimba-lose-250960.mp3')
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
