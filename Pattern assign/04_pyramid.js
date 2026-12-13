// Task 4: Print a Pyramid
function printPyramid(n) {
    for (let i = 1; i <= n; i++) {
        let row = " ".repeat(n - i);
        row += "* ".repeat(i).trimEnd();
        console.log(row);
    }
}

printPyramid(5);
