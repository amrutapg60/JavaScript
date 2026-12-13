const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function ask(question) {
    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(question);
    rl.close();
    return answer;
}

// Exercise 9: Find the Largest of Three Numbers
async function main() {
    const a = Number(await ask("Enter first number: "));
    const b = Number(await ask("Enter second number: "));
    const c = Number(await ask("Enter third number: "));

    let largest;
    if (a >= b && a >= c) {
        largest = a;
    } else if (b >= a && b >= c) {
        largest = b;
    } else {
        largest = c;
    }

    console.log("The largest number is", largest);
}
main();
