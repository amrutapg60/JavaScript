const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let marks = [];

function menu() {
    console.log("\n1. Add Marks");
    console.log("2. Calculate Result");
    console.log("3. Reset");
    console.log("4. Exit");

    rl.question("Enter your choice: ", function(choice) {

        if (choice == 1) {
            rl.question("Enter marks: ", function(mark) {
                marks.push(Number(mark));
                console.log("Marks Added!");
                menu();
            });
        }

        else if (choice == 2) {
            if (marks.length == 0) {
                console.log("No Marks Available");
            } else {
                let total = 0;

                for (let i = 0; i < marks.length; i++) {
                    total += marks[i];
                }

                console.log("Marks:", marks);
                console.log("Total:", total);
                console.log("Average:", total / marks.length);
                console.log("Highest:", Math.max(...marks));
                console.log("Lowest:", Math.min(...marks));
            }
            menu();
        }

        else if (choice == 3) {
            marks = [];
            console.log("Marks Reset!");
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