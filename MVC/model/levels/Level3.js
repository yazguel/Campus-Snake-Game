// Level 3: PC-Pool
export const Level3 = {
    rectObstacles: [
        // Wand oben mit Whiteboard
        { col1: 1, row1: 1, col2: 20, row2: 4 },

        // Schreibtisch oben rechts
        // größeres Feld, damit Food nicht spawnt
        { col1: 15, row1: 5, col2: 20, row2: 8 },


        // Computerarbeitsplätze & Stühle
        // Reihe 1
        // Tisch links
        { col1: 3, row1: 11, col2: 5, row2: 13 },
        { col1: 4, row1: 14, col2: 4, row2: 14} ,
        
        // Tisch Mitte
        { col1: 9, row1: 11, col2: 11, row2: 13 },
        { col1: 10, row1: 14, col2: 10, row2: 14 },

        // Tisch rechts
        { col1: 15, row1: 11, col2: 17, row2: 13 },
        { col1: 16, row1: 14, col2: 16, row2: 14 },

        // Reihe 2
        // Tisch links
        { col1: 3, row1: 16, col2: 5, row2: 18 },
        { col1: 4, row1: 19, col2: 4, row2: 19 },

        // Tisch Mitte
        { col1: 9, row1: 16, col2: 11, row2: 18 },
        { col1: 10, row1: 19, col2: 10, row2: 19 },

        // Tisch rechts
        { col1: 15, row1: 16, col2: 17, row2: 18 },
        { col1: 16, row1: 19, col2: 16, row2: 19 }
    ],
    
    initialSnakeX: 1,
    initialSnakeY: 5,
    background: 'gebäude_4.jpg',
    key: 'level3',
    speed: 140
};