const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let names = [];

function menu() {
    console.log("\n1. Add Name");
    console.log("2. Show Names");
    console.log("3. Sort Names");
    console.log("4. Reset");
    console.log("5. Exit");

    rl.question("Enter your choice: ", function(choice) {

        if (choice == 1) {
            rl.question("Enter name: ", function(name) {
                names.push(name);
                console.log("Name Added!");
                menu();
            });
        }

        else if (choice == 2) {
            console.log("Names:", names);
            menu();
        }

        else if (choice == 3) {
            names.sort();
            console.log("Sorted Names:", names);
            menu();
        }

        else if (choice == 4) {
            names = [];
            console.log("Names Reset!");
            menu();
        }

        else if (choice == 5) {
            rl.close();
        }

        else {
            console.log("Invalid Choice!");
            menu();
        }
    });
}

menu();