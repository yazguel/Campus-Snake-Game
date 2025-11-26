// Level 1: Gebäude 1 (Bib)
export const Level1 = {
    rectObstacles: [
        // Bücherregale oben
        { col1: 1, row1: 1, col2: 20, row2: 2 },

        // Großer Tisch oben rechts
        { col1: 13, row1: 4, col2: 16, row2: 9 },

        // Doppel-Coach links
        { col1: 3, row1: 10, col2: 4, row2: 12 },

        // Tisch links Mitte
        { col1: 6, row1: 9, col2: 8, row2: 11 },

        // Kleine Coach Mitte
        { col1: 7, row1: 13, col2: 8, row2: 14 },

        // Tisch rechts Mitte
        { col1: 14, row1: 14, col2: 15, row2: 15 },

        // Doppel-Coach rechts
        { col1: 17, row1: 13, col2: 18, row2: 15 },

        // Bücherregale unten links
        { col1: 1, row1: 18, col2: 8, row2: 20 },

        // Bücherregale unten rechts
        { col1: 13, row1: 18, col2: 20, row2: 20 }
    ],
    
    initialSnakeX: 1,
    initialSnakeY: 3,
    background: 'gebäude_1.jpg',
    //key: 'level1',
    speed: 180
};