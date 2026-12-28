
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let tasks = [];

function showMenu() {
    console.log("\n===== TO-DO LIST MANAGER =====");
    console.log("1. Add Task");
    console.log("2. View Tasks");
    console.log("3. Delete Task");
    console.log("4. Clear All Tasks");
    console.log("5. Exit");

    rl.question("Enter your choice: ", function(choice) {

        if (choice === "1") {
            rl.question("Enter task: ", function(task) {
                tasks.push(task);
                console.log("Task added successfully!");
                showMenu();
            });
        }

        else if (choice === "2") {
            if (tasks.length === 0) {
                console.log("No tasks available.");
            } else {
                console.log("\nYour Tasks:");
                for (let i = 0; i < tasks.length; i++) {
                    console.log((i + 1) + ". " + tasks[i]);
                }
            }
            showMenu();
        }

        else if (choice === "3") {
            if (tasks.length === 0) {
                console.log("No tasks to delete.");
                showMenu();
            } else {
                rl.question("Enter task number to delete: ", function(num) {
                    let index = Number(num) - 1;

                    if (index >= 0 && index < tasks.length) {
                        tasks.splice(index, 1);
                        console.log("Task deleted successfully!");
                    } else {
                        console.log("Invalid task number.");
                    }

                    showMenu();
                });
            }
        }

        else if (choice === "4") {
            tasks = [];
            console.log("All tasks cleared!");
            showMenu();
        }

        else if (choice === "5") {
            console.log("Thank you!");
            rl.close();
        }

        else {
            console.log("Invalid choice. Try again.");
            showMenu();
        }
    });
}

showMenu();