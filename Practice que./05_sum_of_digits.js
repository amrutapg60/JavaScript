const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function ask(question) {
    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(question);
    rl.close();
    return answer;
}

// Exercise 5: Sum of Digits using do...while
async function main() {
    let number = Math.abs(Math.trunc(Number(await ask("Enter a number: "))));
    let sum = 0;
    let digits = [];

    do {
        const digit = number % 10;
        digits.unshift(digit);
        sum += digit;
        number = Math.floor(number / 10);
    } while (number > 0);

    console.log(digits.join("+"));
    console.log("Sum of digits:", sum);
}
main();
