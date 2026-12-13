// Task 3: Print an Inverted Right-Angled Triangle
function printInvertedTriangle(n) {
    for (let i = n; i >= 1; i--) {
        let row = "";
        for (let j = 1; j <= i; j++) {
            row += "* ";
        }
        console.log(row);
    }
}

printInvertedTriangle(5);
