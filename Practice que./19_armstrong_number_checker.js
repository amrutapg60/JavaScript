const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function ask(question) {
    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(question);
    rl.close();
    return answer;
}

// Exercise 19: Armstrong Number Checker
async function main() {
    const number = Math.trunc(Number(await ask("Enter a number: ")));

    if (number < 0) {
        console.log(`${number} is not an Armstrong number.`);
        return;
    }

    const digits = String(number).split("");
    const power = digits.length;
    const sum = digits.reduce((total, digit) => total + Number(digit) ** power, 0);

    if (sum === number) {
        console.log(`${number} is an Armstrong number.`);
    } else {
        console.log(`${number} is not an Armstrong number.`);
    }

    console.log(`${digits.map(digit => `${digit}^${power}`).join(" + ")} = ${sum}`);
}
main();
