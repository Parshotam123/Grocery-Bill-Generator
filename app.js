let itemNames = ["chicken", "pizza", "bread", "milk", "apple"];
let itemPrices = [12.50, 8.00, 2.50, 3.00, 0.75];

function findPrice(itemName, quantity) {

    for (let i = 0; i < itemNames.length; i++) {

        if (itemNames[i].toLowerCase() === itemName.toLowerCase()) {
            let totalPrice = itemPrices[i] * quantity;
            return `The total for ${quantity}kg of ${itemNames[i]} is $${totalPrice.toFixed(2)}`;
        }
    }
    return `${itemName} is not on the price list.`;
}

let userItem = prompt("Enter a grocery item (e.g., chicken):");
let userQuantity = parseFloat(prompt(`Enter the quantity for ${userItem} (in kg):`));

if (isNaN(userQuantity) || userQuantity <= 0) {
    console.log("Invalid quantity. Please enter a number greater than 0.");
}
else {
    let result = findPrice(userItem, userQuantity);
    console.log("--- Bill Calculation ---");
    console.log(result);
}