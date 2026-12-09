
let num = Number(prompt("Enter a number:"));

let result = "";

// 1. Positive, Negative or Zero
if (num > 0) {
    result += "Number is Positive<br>";
}
else if (num < 0) {
    result += "Number is Negative<br>";
}
else {
    result += "Number is Zero<br>";
}

// 2. Even or Odd
if (num !== 0) {
    if (num % 2 === 0) {
        result += "Number is Even<br>";
    }
    else {
        result += "Number is Odd<br>";
    }
}

// 3. Divisible by 3 and 5
if (num % 3 === 0 && num % 5 === 0) {
    result += "Divisible by both 3 and 5<br>";
}
else {
    result += "Not divisible by both 3 and 5<br>";
}

// 4. Two-digit, Three-digit or Other
let n = Math.abs(Math.trunc(num));

if (n >= 10 && n <= 99) {
    result += "Two-digit Number";
}
else if (n >= 100 && n <= 999) {
    result += "Three-digit Number";
}
else {
    result += "Other Number";
}

// Display result
document.getElementById("output").innerHTML =
    "Entered Number: " + num + "<br><br>" + result;
