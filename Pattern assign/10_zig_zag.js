// Task 10: Zig-Zag Pattern
// Prints a 3-line zig-zag pattern across n columns.
function printZigZag(n) {
    let top = "";
    let middle = "";
    let bottom = "";

    for (let i = 1; i <= n; i++) {
        if (i % 4 === 1 || i % 4 === 3) {
            top += "* ";
            middle += "  ";
            bottom += "* ";
        } else if (i % 4 === 2) {
            top += "  ";
            middle += "* ";
            bottom += "  ";
        } else {
            top += "  ";
            middle += "* ";
            bottom += "  ";
        }
    }

    console.log(top);
    console.log(middle);
    console.log(bottom);
}

printZigZag(5);
