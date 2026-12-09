
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter Username: ", function(username) {

    let valid = true;

    if (username.length < 5) {
        console.log("Invalid: Username must contain at least 5 characters.");
        valid = false;
    }

    if (username.includes(" ")) {
        console.log("Invalid: Username must not contain spaces.");
        valid = false;
    }

    let first = username[0];

    if (!((first >= 'A' && first <= 'Z') ||
          (first >= 'a' && first <= 'z'))) {
        console.log("Invalid: Username must start with an alphabet.");
        valid = false;
    }

    let hasNumber = false;

    for (let i = 0; i < username.length; i++) {
        if (username[i] >= '0' && username[i] <= '9') {
            hasNumber = true;
        }
    }

    if (!hasNumber) {
        console.log("Invalid: Username must contain at least one number.");
        valid = false;
    }

    let last = username[username.length - 1];

    if (last >= '0' && last <= '9') {
        console.log("Invalid: Username must not end with a number.");
        valid = false;
    }

    if (valid) {
        console.log("Username is Valid!");
    } else {
        console.log("Username is Invalid!");
    }

    rl.close();
});
