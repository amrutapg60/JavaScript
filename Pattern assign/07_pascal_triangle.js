// Task 7: Pascal's Triangle
function printPascalTriangle(n) {
    for (let i = 0; i < n; i++) {
        let row = " ".repeat(n - i);
        let value = 1;

        for (let j = 0; j <= i; j++) {
            row += value + " ";
            value = value * (i - j) / (j + 1);
        }

        console.log(row);
    }
}

printPascalTriangle(5);
