const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function ask(question) {
    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(question);
    rl.close();
    return answer;
}

// Exercise 14: Factorial using while loop
async function main() {
    const number = Math.trunc(Number(await ask("Enter a number: ")));

    if (number < 0) {
        console.log("Factorial is not defined for negative numbers.");
        return;
    }

    let factorial = 1;
    let i = number;

    while (i >= 1) {
        factorial *= i;
        i--;
    }

    console.log(`Factorial of ${number}: ${factorial}`);

    if (number > 0) {
        console.log(Array.from({ length: number }, (_, index) => number - index).join(" * "));
    } else {
        console.log("0! = 1");
    }
}
main();
