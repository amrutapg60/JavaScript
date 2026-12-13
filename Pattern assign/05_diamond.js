// Task 5: Print a Diamond (height = 2*n - 1)
function printDiamond(n) {
    // Upper half, including the middle row
    for (let i = 1; i <= n; i++) {
        let row = " ".repeat(n - i) + "* ".repeat(i);
        console.log(row);
    }

    // Lower half
    for (let i = n - 1; i >= 1; i--) {
        let row = " ".repeat(n - i) + "* ".repeat(i);
        console.log(row);
    }
}

printDiamond(5);
