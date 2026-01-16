document.addEventListener('DOMContentLoaded', () => {
    // Element-Abrufe
    const mainMenu = document.getElementById('main-menu');
    const levelSelectMenu = document.getElementById('level-select-menu');
    const gameScreen = document.getElementById('game-screen');

    const music = document.getElementById('bg-music');
    const soundBtn = document.getElementById('sound-toggle');
    const icon = soundBtn.querySelector('i');

    const startButton = document.getElementById('start-button');
    const backButton = document.getElementById('back-button');
    const levelButtons = document.querySelectorAll('.level-button');

    const anleitungButton = document.getElementById('anleitung-button');
    const creditsButton = document.getElementById('credits-button');
    const anleitungScreen = document.getElementById('anleitung-screen');
    const creditsScreen = document.getElementById('credits-screen');
    const anleitungBack = document.getElementById('anleitung-back');
    const creditsBack = document.getElementById('credits-back');

    const canvas = document.getElementById('gameCanvas');

    const winScreen = document.getElementById('win-screen');
    const winBack = document.getElementById('win-back');

    function showScreen(screenToShow) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        screenToShow.classList.add('active');
    }

    // Hilfsfunktion: aus globalem State lesen
    function getUnlockedMaxLevel() {
        return window.unlockedMaxLevel || 1;
    }

    // Level-Buttons je nach Fortschritt sperren/freischalten
    function updateLevelButtons() {
        const max = getUnlockedMaxLevel();

        levelButtons.forEach(button => {
            const level = parseInt(button.dataset.level, 10);

            if (level <= max) {
                button.disabled = false;
                button.classList.remove('locked');
            } else {
                button.disabled = true;
                button.classList.add('locked');
            }
        });
    }
    const resetProgressBtn = document.getElementById('reset-progress');

    if (resetProgressBtn) {
        resetProgressBtn.addEventListener('click', () => {
            localStorage.removeItem('unlockedMaxLevel');
            window.unlockedMaxLevel = 1;

            alert("Fortschritt wurde zurückgesetzt!");

            // Level-Buttons aktualisieren
            updateLevelButtons();
        });
    }


    // --- 1. Hauptmenü Navigation ---

    if (startButton) {
        startButton.addEventListener('click', () => {
            updateLevelButtons();
            showScreen(levelSelectMenu);
        });
    }

    if (anleitungButton && anleitungBack) {
        anleitungButton.addEventListener('click', () => { showScreen(anleitungScreen); });
        anleitungBack.addEventListener('click', () => { showScreen(mainMenu); });
    }

    if (creditsButton && creditsBack) {
        creditsButton.addEventListener('click', () => { showScreen(creditsScreen); });
        creditsBack.addEventListener('click', () => { showScreen(mainMenu); });
    }

    // --- 2. Level Auswahl & Spielstart ---

    if (backButton) {
        backButton.addEventListener('click', () => {
            showScreen(mainMenu);
        });
    }

    // Beim Klick auf einen Level-Button
    levelButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const selectedLevel = parseInt(event.currentTarget.dataset.level, 10);
            const maxAllowed = getUnlockedMaxLevel();

            if (selectedLevel > maxAllowed) {
                alert(`Level ${selectedLevel} ist noch gesperrt. 
Spiele zuerst Level ${selectedLevel - 1}.`);
                return;
            }

            console.log(`Starte Spiel auf Level: ${selectedLevel}`);

            if (canvas) canvas.style.display = 'block';
            showScreen(gameScreen);

            if (window.gameController) {
                window.gameController.start(selectedLevel);
            } else {
                document.dispatchEvent(
                    new KeyboardEvent('keydown', { key: String(selectedLevel) })
                );
            }
        });
    });

    // --- 3. Win Screen zurück zum Menü ---

    if (winBack) {
        winBack.addEventListener('click', () => {
            updateLevelButtons();
            showScreen(levelSelectMenu);   // Zur Level-Auswahl
        });
    }

    // initial einmal setzen
    updateLevelButtons();

    // --- Hintergrundmusik Steuerung ---
    let isPlaying = false;

    // angenehme Standardlautstärke
    music.volume = 0.2;

    soundBtn.addEventListener('click', () => {
        if (!isPlaying) {
            music.play().catch(() => {
                console.log('Musik darf erst nach User-Interaktion starten');
            });
            icon.className = 'fa-solid fa-volume-high';
        } else {
            music.pause();
            icon.className = 'fa-solid fa-volume-xmark';
        }
        isPlaying = !isPlaying;
    });
});


