const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function ask(question) {
    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(question);
    rl.close();
    return answer;
}

// Exercise 18: Fibonacci Sequence
async function main() {
    const terms = Math.trunc(Number(await ask("How many terms? ")));

    if (terms <= 0) {
        console.log("Please enter a positive number of terms.");
        return;
    }

    let first = 0;
    let second = 1;
    const sequence = [];

    for (let i = 1; i <= terms; i++) {
        sequence.push(first);
        const next = first + second;
        first = second;
        second = next;
    }

    console.log("Fibonacci sequence:", sequence.join(", "));
}
main();
