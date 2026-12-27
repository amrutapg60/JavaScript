// Assignment 7: Reverse the Characters in a String
function reverseString(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

console.log(reverseString("JavaScript")); // Output: tpircSavaJ
