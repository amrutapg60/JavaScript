// Task 9: Hourglass Pattern
function printHourglass(n) {
    // Upper half
    for (let i = n; i >= 1; i--) {
        let row = " ".repeat(n - i);
        row += "* ".repeat(i);
        console.log(row);
    }

    // Lower half
    for (let i = 2; i <= n; i++) {
        let row = " ".repeat(n - i);
        row += "* ".repeat(i);
        console.log(row);
    }
}

printHourglass(4);
