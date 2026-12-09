
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter Customer Name: ", function(name) {

    rl.question("Enter Number of Products: ", function(n) {

        n = Number(n);

        let totalAmount = 0;
        let totalQuantity = 0;

        function getProduct(i) {

            if (i > n) {

                let discount = 0;
                let additionalDiscount = 0;

                if (totalAmount >= 1000 && totalAmount < 5000) {
                    discount = totalAmount * 0.05;
                }
                else if (totalAmount >= 5000 && totalAmount < 10000) {
                    discount = totalAmount * 0.10;
                }
                else if (totalAmount >= 10000) {
                    discount = totalAmount * 0.15;
                }

                if (totalQuantity > 5) {
                    additionalDiscount = 100;
                }

                let finalAmount = totalAmount - discount - additionalDiscount;

                console.log("\n===== SHOPPING BILL =====");
                console.log("Customer Name:", name);
                console.log("Total Products:", totalQuantity);
                console.log("Total Amount: Rs.", totalAmount);
                console.log("Discount: Rs.", discount);
                console.log("Additional Discount: Rs.", additionalDiscount);
                console.log("Final Amount: Rs.", finalAmount);

                if (finalAmount > 10000) {
                    console.log("Customer Category: Premium Customer");
                } else {
                    console.log("Customer Category: Regular Customer");
                }

                rl.close();
                return;
            }

            rl.question("Enter Product Name: ", function(productName) {

                rl.question("Enter Product Price: ", function(price) {

                    rl.question("Enter Quantity: ", function(quantity) {

                        price = Number(price);
                        quantity = Number(quantity);

                        let productTotal = price * quantity;

                        totalAmount = totalAmount + productTotal;
                        totalQuantity = totalQuantity + quantity;

                        console.log(productName, "Total: Rs.", productTotal);

                        getProduct(i + 1);
                    });
                });
            });
        }

        if (n <= 0) {
            console.log("Invalid number of products.");
            rl.close();
        } else {
            getProduct(1);
        }

    });
});
