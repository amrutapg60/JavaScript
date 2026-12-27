// Assignment 8: Count the Number of Occurrences of a Specific Character
function countCharacter(str, char) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            count++;
        }
    }
    return count;
}

console.log(countCharacter("hello world", "o")); // Output: 2
