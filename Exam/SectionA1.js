let units = Number(prompt("Enter electricity units:"));

let charges = 0;
let surcharge = 0;

if (units <= 100) {
    charges = units * 2;
}
else if (units <= 200) {
    charges = 200 + (units - 100) * 3;
}
else {
    charges = 500 + (units - 200) * 5;
}

if (charges > 1000) {
    surcharge = charges * 0.05;
}

let finalBill = charges + surcharge;

console.log("----- Electricity Bill -----");
console.log("Units Consumed:", units);
console.log("Electricity Charges: Rs.", charges);
console.log("Surcharge: Rs.", surcharge);
console.log("Final Bill Amount: Rs.", finalBill);

alert(
    "Electricity Bill\n" +
    "Units Consumed: " + units +
    "\nElectricity Charges: Rs. " + charges +
    "\nSurcharge: Rs. " + surcharge +
    "\nFinal Bill Amount: Rs. " + finalBill
);
