const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function ask(question) {
    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(question);
    rl.close();
    return answer;
}

// Exercise 10: Palindrome Checker
async function main() {
    const value = await ask("Enter a string: ");
    const cleaned = value.toLowerCase().replace(/[^a-z0-9]/g, "");
    const reversed = cleaned.split("").reverse().join("");

    if (cleaned === reversed) {
        console.log(`${value} is a palindrome.`);
    } else {
        console.log(`${value} is not a palindrome.`);
    }
}
main();
