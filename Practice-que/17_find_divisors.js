const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function ask(question) {
    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(question);
    rl.close();
    return answer;
}

// Exercise 17: Find Divisors of a Number
async function main() {
    const number = Math.trunc(Number(await ask("Enter a positive number: ")));

    if (number <= 0) {
        console.log("Please enter a positive number.");
        return;
    }

    const divisors = [];
    for (let i = 1; i <= number; i++) {
        if (number % i === 0) {
            divisors.push(i);
        }
    }

    console.log(`Divisors of ${number}: ${divisors.join(", ")}`);
}
main();
