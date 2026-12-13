const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

async function ask(question) {
    const rl = readline.createInterface({ input, output });
    const answer = await rl.question(question);
    rl.close();
    return answer;
}

// Exercise 16: Leap Year Checker
async function main() {
    const year = Math.trunc(Number(await ask("Enter a year: ")));

    if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
        console.log(`${year} is a leap year.`);
    } else {
        console.log(`${year} is not a leap year.`);
    }
}
main();
