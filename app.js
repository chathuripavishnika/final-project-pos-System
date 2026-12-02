
let burgerCart = [];

function addBurger(name, price) {

    let existing = burgerCart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        burgerCart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayBurgerCart();
}

function displayBurgerCart() {

    let cart = document.getElementById("burgerCart");

    cart.innerHTML = "";

    let total = 0;

    burgerCart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        cart.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>Rs. ${item.price}</td>

                <td>
                    <button onclick="changeBurgerQty(${index},-1)">-</button>

                    ${item.quantity}

                    <button onclick="changeBurgerQty(${index},1)">+</button>
                </td>

                <td>Rs. ${itemTotal}</td>

                <td>
                    <button class="btn btn-danger btn-sm"
                        onclick="removeBurger(${index})">
                        Remove
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("burgerTotal").innerText = total;
}

function changeBurgerQty(index, amount) {

    burgerCart[index].quantity += amount;

    if (burgerCart[index].quantity <= 0) {
        burgerCart.splice(index, 1);
    }

    displayBurgerCart();
}

function removeBurger(index) {

    burgerCart.splice(index, 1);

    displayBurgerCart();
}

function generateBurgerBill() {

    let customer = document.getElementById("burgerCustomer").value.trim();

    if (customer === "") {
        alert("Please enter customer name!");
        return;
    }

    if (burgerCart.length === 0) {
        alert("Please select a burger!");
        return;
    }

    let total = 0;

    let details = `
        <table class="table table-bordered text-center">
            <tr>
                <th>Burger</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
            </tr>
    `;

    burgerCart.forEach(item => {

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

    document.getElementById("burgerBillName").innerText = customer;

    document.getElementById("burgerOrderId").innerText =
        "BUR" + Date.now();

    document.getElementById("burgerDate").innerText =
        new Date().toLocaleString();

    document.getElementById("burgerBillDetails").innerHTML = details;

    document.getElementById("burgerBillTotal").innerText = total;

    document.getElementById("burgerBill").style.display = "block";

    document.getElementById("burgerBill").scrollIntoView({
        behavior: "smooth"
    });
}
```