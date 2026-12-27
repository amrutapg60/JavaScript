// Assignment 10: Check if a String Starts and Ends with the Same Character
function startsAndEndsSame(str) {
    if (str.length === 0) {
        return false;
    }
    return str[0] === str[str.length - 1];
}

console.log(startsAndEndsSame("radar")); // Output: true
console.log(startsAndEndsSame("hello")); // Output: false
