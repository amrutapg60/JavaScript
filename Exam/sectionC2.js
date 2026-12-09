
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a sentence: ", function(sentence) {

    let characters = 0;
    let vowels = 0;
    let consonants = 0;
    let spaces = 0;

    let reverse = "";

    let currentWord = "";
    let longestWord = "";

    for (let i = 0; i < sentence.length; i++) {

        let ch = sentence[i];

        if (ch === " ") {
            spaces++;
        } else {
            characters++;
        }

        if (ch === 'a' || ch === 'e' || ch === 'i' ||
            ch === 'o' || ch === 'u' ||
            ch === 'A' || ch === 'E' || ch === 'I' ||
            ch === 'O' || ch === 'U') {

            vowels++;

        } else if ((ch >= 'a' && ch <= 'z') ||
                   (ch >= 'A' && ch <= 'Z')) {

            consonants++;
        }

        reverse = ch + reverse;

        if (ch !== " ") {
            currentWord = currentWord + ch;
        } else {
            if (currentWord.length > longestWord.length) {
                longestWord = currentWord;
            }
            currentWord = "";
        }
    }

    if (currentWord.length > longestWord.length) {
        longestWord = currentWord;
    }

    console.log("\nTotal Characters (excluding spaces):", characters);
    console.log("Total Vowels:", vowels);
    console.log("Total Consonants:", consonants);
    console.log("Total Spaces:", spaces);
    console.log("Reverse Sentence:", reverse);
    console.log("Longest Word:", longestWord);

    rl.close();
});
