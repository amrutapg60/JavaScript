const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function ask(question) {
    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(question);
    rl.close();
    return answer;
}

// Exercise 15: Average of N Numbers
async function main() {
    const n = Math.trunc(Number(await ask("How many numbers? ")));

    if (n <= 0) {
        console.log("Please enter a positive count.");
        return;
    }

    let sum = 0;
    for (let i = 1; i <= n; i++) {
        const number = Number(await ask(`Enter number ${i}: `));
        sum += number;
    }

    console.log("Sum:", sum);
    console.log("Average:", sum / n);
}
main();
