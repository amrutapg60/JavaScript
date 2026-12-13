// Exercise 20: Number Pyramid
function generatePyramid(rows) {
    for (let i = 1; i <= rows; i++) {
        let line = "";

        // Add spaces
        for (let space = 1; space <= rows - i; space++) {
            line += " ";
        }

        // Increasing numbers
        for (let num = 1; num <= i; num++) {
            line += num;
        }

        // Decreasing numbers
        for (let num = i - 1; num >= 1; num--) {
            line += num;
        }

        console.log(line);
    }
}

generatePyramid(5);
