
let drinkCart = [];



function addDrink(name, price) {

    let existing = drinkCart.find(item => item.name === name);

    if (existing) {

        existing.quantity++;

    } else {

        drinkCart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    displayDrinkCart();
}



function displayDrinkCart() {

    let cart = document.getElementById("drinkCart");

    cart.innerHTML = "";

    let total = 0;

    drinkCart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        cart.innerHTML += `
            <tr>

                <td>${item.name}</td>

                <td>Rs. ${item.price}</td>

                <td>
                    <button onclick="changeDrinkQty(${index},-1)">-</button>

                    ${item.quantity}

                    <button onclick="changeDrinkQty(${index},1)">+</button>
                </td>

                <td>Rs. ${itemTotal}</td>

                <td>
                    <button class="btn btn-danger btn-sm"
                    onclick="removeDrink(${index})">
                        Remove
                    </button>
                </td>

            </tr>
        `;

    });

    document.getElementById("drinkTotal").innerText = total;

}



function changeDrinkQty(index, amount) {

    drinkCart[index].quantity += amount;

    if (drinkCart[index].quantity <= 0) {

        drinkCart.splice(index, 1);

    }

    displayDrinkCart();

}



function removeDrink(index) {

    drinkCart.splice(index, 1);

    displayDrinkCart();

}



function generateDrinkBill() {

    let customer = document.getElementById("drinkCustomer").value.trim();

    if (customer === "") {

        alert("Please enter customer name!");

        return;

    }

    if (drinkCart.length === 0) {

        alert("Please select a drink!");

        return;

    }

    let total = 0;

    let details = `
        <table class="table table-bordered text-center">

            <tr>
                <th>Drink</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
            </tr>
    `;


    drinkCart.forEach(item => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        details += `
            <tr>

                <td>${item.name}</td>

                <td>Rs. ${item.price}</td>

                <td>${item.quantity}</td>

                <td>Rs. ${itemTotal}</td>

            </tr>
        `;

    });


    details += "</table>";


    
    document.getElementById("drinkBillName").innerText = customer;

    document.getElementById("drinkOrderId").innerText = "DRK" + Date.now();

    document.getElementById("drinkDate").innerText = new Date().toLocaleString();

    document.getElementById("drinkBillDetails").innerHTML = details;

    document.getElementById("drinkBillTotal").innerText = total;


    document.getElementById("drinkBill").style.display = "block";

    document.getElementById("drinkBill").scrollIntoView({
        behavior: "smooth"
    });

}
