const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function ask(question) {
    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(question);
    rl.close();
    return answer;
}

// Exercise 3: Number Guessing Game
async function main() {
    const secretNumber = Math.floor(Math.random() * 10) + 1;
    let guess;

    do {
        guess = Number(await ask("Guess the number (1 to 10): "));

        if (guess < secretNumber) {
            console.log("Too low! Try again.");
        } else if (guess > secretNumber) {
            console.log("Too high! Try again.");
        } else {
            console.log("Correct! You guessed the number.");
        }
    } while (guess !== secretNumber);
}
main();
