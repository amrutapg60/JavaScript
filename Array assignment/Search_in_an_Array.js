const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let names = ["Amruta", "Priya", "Sneha", "Pooja", "Riya"];

console.log("Names:", names);

rl.question("Enter name to search: ", function(search) {

    let found = false;

    for (let i = 0; i < names.length; i++) {
        if (names[i].toLowerCase() == search.toLowerCase()) {
            found = true;
            break;
        }
    }

    if (found) {
        console.log("Name Found!");
    } else {
        console.log("Name Not Found!");
    }

    rl.close();
});