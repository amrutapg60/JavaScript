// Task 6: Number Pyramid
// Each row contains its row number repeated.
function printNumberPyramid(n) {
    for (let i = 1; i <= n; i++) {
        let row = " ".repeat(n - i);
        for (let j = 1; j <= i; j++) {
            row += i + " ";
        }
        console.log(row);
    }
}

printNumberPyramid(4);
