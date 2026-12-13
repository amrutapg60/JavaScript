const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function ask(question) {
    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(question);
    rl.close();
    return answer;
}

// Exercise 11: Count Vowels and Consonants
async function main() {
    const value = await ask("Enter a string: ");
    let vowels = 0;
    let consonants = 0;

    for (const character of value.toLowerCase()) {
        if (character >= "a" && character <= "z") {
            if ("aeiou".includes(character)) {
                vowels++;
            } else {
                consonants++;
            }
        }
    }

    console.log("Vowels:", vowels);
    console.log("Consonants:", consonants);
}
main();
