const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function ask(question) {
    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(question);
    rl.close();
    return answer;
}

// Exercise 12: Reverse a Number using while loop
async function main() {
    let number = Math.trunc(Number(await ask("Enter a number: ")));
    const sign = number < 0 ? -1 : 1;
    number = Math.abs(number);

    let reversed = 0;
    while (number > 0) {
        const digit = number % 10;
        reversed = reversed * 10 + digit;
        number = Math.floor(number / 10);
    }

    console.log("Reversed number:", reversed * sign);
}
main();
