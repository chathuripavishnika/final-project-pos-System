
let pizzaCart = [];



function addPizza(name, price) {

    let existing = pizzaCart.find(item => item.name === name);

    if (existing) {

        existing.quantity++;

    } else {

        pizzaCart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    displayPizzaCart();
}



function displayPizzaCart() {

    let cart = document.getElementById("pizzaCart");

    cart.innerHTML = "";

    let total = 0;

    pizzaCart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        cart.innerHTML += `
            <tr>

                <td>${item.name}</td>

                <td>Rs. ${item.price}</td>

                <td>
                    <button onclick="changePizzaQty(${index},-1)">-</button>

                    ${item.quantity}

                    <button onclick="changePizzaQty(${index},1)">+</button>
                </td>

                <td>Rs. ${itemTotal}</td>

                <td>
                    <button class="btn btn-danger btn-sm"
                    onclick="removePizza(${index})">
                        Remove
                    </button>
                </td>

            </tr>
        `;

    });

    document.getElementById("pizzaTotal").innerText = total;

}



function changePizzaQty(index, amount) {

    pizzaCart[index].quantity += amount;

    if (pizzaCart[index].quantity <= 0) {

        pizzaCart.splice(index, 1);

    }

    displayPizzaCart();

}



function removePizza(index) {

    pizzaCart.splice(index, 1);

    displayPizzaCart();

}



function generatePizzaBill() {

    let customer = document.getElementById("pizzaCustomer").value.trim();

    if (customer === "") {

        alert("Please enter customer name!");

        return;

    }

    if (pizzaCart.length === 0) {

        alert("Please select a pizza!");

        return;

    }

    let total = 0;

    let details = `
        <table class="table table-bordered text-center">

            <tr>
                <th>Pizza</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
            </tr>
    `;


    pizzaCart.forEach(item => {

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


    
    document.getElementById("pizzaBillName").innerText = customer;

    document.getElementById("pizzaOrderId").innerText = "PIZ" + Date.now();

    document.getElementById("pizzaDate").innerText = new Date().toLocaleString();

    document.getElementById("pizzaBillDetails").innerHTML = details;

    document.getElementById("pizzaBillTotal").innerText = total;


    document.getElementById("pizzaBill").style.display = "block";

    document.getElementById("pizzaBill").scrollIntoView({
        behavior: "smooth"
    });

}
