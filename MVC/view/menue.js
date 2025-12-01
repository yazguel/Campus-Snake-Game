document.addEventListener('DOMContentLoaded', () => {
    // Element-Abrufe
    const mainMenu        = document.getElementById('main-menu');
    const levelSelectMenu = document.getElementById('level-select-menu');
    const gameScreen      = document.getElementById('game-screen');
    // const gameOverScreen  = document.getElementById('game-over-screen'); // aktuell nicht vorhanden

    const startButton     = document.getElementById('start-button');
    const backButton      = document.getElementById('back-button');
    const levelButtons    = document.querySelectorAll('.level-button');
    // const restartYes      = document.getElementById('restart-yes');      // aktuell nicht vorhanden
    // const restartNo       = document.getElementById('restart-no');       // aktuell nicht vorhanden
    
    const anleitungButton  = document.getElementById('anleitung-button');
    const creditsButton    = document.getElementById('credits-button');
    const anleitungScreen  = document.getElementById('anleitung-screen');
    const creditsScreen    = document.getElementById('credits-screen');
    const anleitungBack    = document.getElementById('anleitung-back');
    const creditsBack      = document.getElementById('credits-back');

    // Zurück-Pfeil im Game-Screen (bei dir im HTML auskommentiert)
    // const backToLevelButton = document.getElementById('back-to-level-button');
    const canvas          = document.getElementById('gameCanvas');

    const winScreen = document.getElementById('win-screen');
    const winBack   = document.getElementById('win-back');

    // Funktion zum Umschalten der Bildschirme
    function showScreen(screenToShow) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        screenToShow.classList.add('active');
    }

    // --- 1. Hauptmenü Navigation ---

    // Start
    if (startButton) {
        startButton.addEventListener('click', () => {
            showScreen(levelSelectMenu);
        });
    }

    // Anleitung
    if (anleitungButton && anleitungBack) {
        anleitungButton.addEventListener('click', () => { showScreen(anleitungScreen); });
        anleitungBack.addEventListener('click', () => { showScreen(mainMenu); });
    }

    // Credits
    if (creditsButton && creditsBack) {
        creditsButton.addEventListener('click', () => { showScreen(creditsScreen); });
        creditsBack.addEventListener('click', () => { showScreen(mainMenu); });
    }

    // --- 2. Level Auswahl & Spielstart ---

    // Zurück zum Menü (von Level-Auswahl)
    if (backButton) {
        backButton.addEventListener('click', () => {
            showScreen(mainMenu);
        });
    }

    // Beim Klick auf einen Level-Button
    levelButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const level = event.target.dataset.level;
            
            if (level === '1') {
                console.log(`Starte Spiel auf Level: ${level}`);
                
                // Canvas anzeigen und Bildschirm wechseln
                if (canvas) canvas.style.display = 'block';
                document.getElementById('game-container').style.backgroundImage =
                    "url('../assets/mensa.png')";
                showScreen(gameScreen);
                
                if (window.gameController) {
                    window.gameController.start(parseInt(level));
                } else {
                    document.dispatchEvent(new KeyboardEvent('keydown', { key: level })); 
                }
                
            } else {
                console.warn(`Level ${level} ist noch nicht implementiert.`);
            }
        });
    });

    // --- 3. Game Screen Navigation ---

    // Falls du irgendwann wieder einen "zurück"-Button im Game-Screen aktivierst:
    /*
    if (backToLevelButton) {
        backToLevelButton.addEventListener('click', () => {
            showScreen(levelSelectMenu);
        });
    }
    */

    // --- 4. Win Screen ---

    if (winBack) {
        winBack.addEventListener('click', () => {
            // hier kein stopGame(), sonst ReferenceError
            showScreen(levelSelectMenu);   // Zur Level-Auswahl
        });
    }

    // (Game-Over-Logik kannst du später wieder ergänzen, wenn du HTML dafür hast)
});
