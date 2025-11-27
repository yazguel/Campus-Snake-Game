

document.addEventListener('DOMContentLoaded', () => {
    // Element-Abrufe
    const mainMenu = document.getElementById('main-menu');
    const levelSelectMenu = document.getElementById('level-select-menu');
    const gameScreen = document.getElementById('game-screen');
    const gameOverScreen = document.getElementById('game-over-screen');

    const startButton = document.getElementById('start-button');
    const backButton = document.getElementById('back-button');
    const levelButtons = document.querySelectorAll('.level-button');
    const restartYes = document.getElementById('restart-yes');
    const restartNo = document.getElementById('restart-no');
    
    const anleitungButton = document.getElementById('anleitung-button');
    const creditsButton = document.getElementById('credits-button');
    const anleitungScreen = document.getElementById('anleitung-screen');
    const creditsScreen = document.getElementById('credits-screen');
    const anleitungBack = document.getElementById('anleitung-back');
    const creditsBack = document.getElementById('credits-back');

    // Abruf des Zurück-Pfeils im Game-Screen
    const backToLevelButton = document.getElementById('back-to-level-button'); 
    //const backToLevelButton = document.getElementById(pixel-back-btn);
    const canvas = document.getElementById('gameCanvas');


    // Funktion zum Umschalten der Bildschirme
    function showScreen(screenToShow) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        screenToShow.classList.add('active');
    }

    // --- 1. Hauptmenü Navigation ---

    // Start
    startButton.addEventListener('click', () => {
        showScreen(levelSelectMenu);
    });

    // Anleitung
    if (anleitungButton) {
        anleitungButton.addEventListener('click', () => { showScreen(anleitungScreen); });
        anleitungBack.addEventListener('click', () => { showScreen(mainMenu); });
    }

    // Credits
    if (creditsButton) {
        creditsButton.addEventListener('click', () => { showScreen(creditsScreen); });
        creditsBack.addEventListener('click', () => { showScreen(mainMenu); });
    }

    // --- 2. Level Auswahl & Spielstart ---

    // Zurück zum Menü (Level-Auswahl)
    backButton.addEventListener('click', () => {
        showScreen(mainMenu);
    });

    // Beim Klick auf einen Level-Button
    levelButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const level = event.target.dataset.level;
            
            if (level === '1') {
                console.log(`Starte Spiel auf Level: ${level}`);
                
                // Canvas anzeigen und Bildschirm wechseln
                if (canvas) canvas.style.display = 'block';
                document.getElementById('game-container').style.backgroundImage = "url('../assets/mensa.png')"; 
                showScreen(gameScreen);
                
                //spiel start
                // Simuliere Tastendruck "1" (oder 2/3)
                document.dispatchEvent(new KeyboardEvent('keydown', { key: level })); 
                
            } else {
                console.warn(`Level ${level} ist noch nicht implementiert.`);
            }
        });
    });
    
    // --- 3. Game Screen Navigation ---

    // Zurück vom Game Screen zur Level-Auswahl
    backToLevelButton.addEventListener('click', () => {
        // Spiel stoppen und Canvas ausblenden
        stopGame(); 
        showScreen(levelSelectMenu);
    });

    // --- 4. Game Over Screen ---

    // Ja (Neustart)
    restartYes.addEventListener('click', () => {
        stopGame(); // Spiellogik stoppen
        showScreen(levelSelectMenu);
    });

    // Nein (Zurück Hauptmenü)
    restartNo.addEventListener('click', () => {
        stopGame(); // Spiellogik stoppen
        showScreen(mainMenu);
    });
});