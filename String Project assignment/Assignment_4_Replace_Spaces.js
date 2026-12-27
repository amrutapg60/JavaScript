// Assignment 4: Replace All Spaces in a String with Hyphens
function replaceSpaces(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (str[i] === " ") {
            result += "-";
        } else {
            result += str[i];
        }
    }
    return result;
}

console.log(replaceSpaces("Hello World from JavaScript"));
// Output: Hello-World-from-JavaScript
