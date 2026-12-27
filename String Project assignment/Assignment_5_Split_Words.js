// Assignment 5: Split a String into an Array of Words
function splitIntoWords(sentence) {
    let words = [];
    let currentWord = "";

    for (let i = 0; i < sentence.length; i++) {
        if (sentence[i] === " ") {
            if (currentWord !== "") {
                words.push(currentWord);
                currentWord = "";
            }
        } else {
            currentWord += sentence[i];
        }
    }

    if (currentWord !== "") {
        words.push(currentWord);
    }
    return words;
}

console.log(splitIntoWords("This is JavaScript"));
// Output: [ 'This', 'is', 'JavaScript' ]
