// Level 2: Mensa
export const Level2 = {
    rectObstacles: [
        // Essensausgabe
        { col1: 1, row1: 1, col2: 20, row2: 3 },

        // Salatbar
        { col1: 3, row1: 6, col2: 9, row2: 9 },

        // Kasse & Stuhl
        { col1: 16, row1: 7, col2: 18, row2: 13 },
        { col1: 17, row1: 14, col2: 17, row2: 14 },

        // Flaschen-Theke
        { col1: 1, row1: 11, col2: 6, row2: 12 },

        // Tisch links
        { col1: 3, row1: 17, col2: 8, row2: 20 },

        // Tisch rechts
        { col1: 11, row1: 17, col2: 16, row2: 20 }
    ],
    
    initialSnakeX: 1,
    initialSnakeY: 4,
    background: 'gebäude_2.jpg',
    key: 'level2',
    speed: 160
};  