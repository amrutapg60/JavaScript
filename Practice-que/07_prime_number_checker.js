const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function ask(question) {
    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(question);
    rl.close();
    return answer;
}

// Exercise 7: Prime Number Checker
async function main() {
    const number = Math.trunc(Number(await ask("Enter a number: ")));
    let isPrime = number >= 2;

    for (let i = 2; i <= Math.sqrt(number) && isPrime; i++) {
        if (number % i === 0) {
            isPrime = false;
        }
    }

    if (isPrime) {
        console.log(`${number} is a prime number.`);
    } else {
        console.log(`${number} is not a prime number.`);
    }
}
main();
