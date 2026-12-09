
const readline = require("readline/promises");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {

    let balance = 10000;
    let choice;

    do {
        console.log("\n===== DIGITAL ATM MENU =====");
        console.log("1. Check Balance");
        console.log("2. Deposit Money");
        console.log("3. Withdraw Money");
        console.log("4. Exit");

        choice = Number(await rl.question("Enter your choice: "));

        switch (choice) {

            case 1:
                console.log("Current Balance: Rs.", balance);
                break;

            case 2: {
                let amount = Number(await rl.question("Enter deposit amount: "));

                if (amount > 0) {
                    balance = balance + amount;
                    console.log("Deposit Successful!");
                    console.log("New Balance: Rs.", balance);
                } else {
                    console.log("Invalid Deposit Amount");
                }
                break;
            }

            case 3: {
                let amount = Number(await rl.question("Enter withdrawal amount: "));

                if (amount <= 0) {
                    console.log("Invalid Amount");
                }
                else if (amount > balance) {
                    console.log("Insufficient Balance");
                }
                else if (amount % 100 !== 0) {
                    console.log("Amount must be multiple of 100");
                }
                else {
                    balance = balance - amount;
                    console.log("Withdrawal Successful!");
                    console.log("Remaining Balance: Rs.", balance);
                }
                break;
            }

            case 4:
                console.log("Thank you for using ATM!");
                break;

            default:
                console.log("Invalid Choice");
        }

    } while (choice !== 4);

    rl.close();
}

main();
