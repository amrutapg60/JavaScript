const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let numbers = [];

function menu() {
    console.log("\n1. Add Number");
    console.log("2. Show Even and Odd");
    console.log("3. Clear Numbers");
    console.log("4. Exit");

    rl.question("Enter your choice: ", function(choice) {

        if (choice == 1) {
            rl.question("Enter number: ", function(num) {
                if (num !== "" && Number.isInteger(Number(num))) {
                    numbers.push(Number(num));
                    console.log("Number Added!");
                } else {
                    console.log("Enter a valid whole number!");
                }
                menu();
            });
        }

        else if (choice == 2) {
            let even = [];
            let odd = [];

            for (let i = 0; i < numbers.length; i++) {
                if (numbers[i] % 2 == 0) {
                    even.push(numbers[i]);
                } else {
                    odd.push(numbers[i]);
                }
            }

            console.log("All Numbers:", numbers);
            console.log("Even Numbers:", even);
            console.log("Odd Numbers:", odd);

            menu();
        }

        else if (choice == 3) {
            numbers = [];
            console.log("Numbers Cleared!");
            menu();
        }

        else if (choice == 4) {
            rl.close();
        }

        else {
            console.log("Invalid Choice!");
            menu();
        }
    });
}

menu();
