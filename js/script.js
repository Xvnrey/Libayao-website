var accountName = "NITIBREW Cafe";
var gcashNumber = "0935 564 2238";
var mayaNumber = "0935 564 2238";

var cart = [];

function show(id) {
    document.getElementById(id).style.display = "block";
}

function hide(id) {
    document.getElementById(id).style.display = "none";
}

function setText(id, text) {
    document.getElementById(id).innerHTML = text;
}

function getValue(id) {
    return document.getElementById(id).value;
}

function getChoice(name) {
    return document.querySelector("input[name='" + name + "']:checked").value;
}

function findItem(name) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name == name) {
            return i;
        }
    }
    return -1;
}

function getTotal() {
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        total = total + cart[i].price * cart[i].qty;
    }
    return total;
}

function addToCart(name, price) {
    var place = findItem(name);

    if (place == -1) {
        cart.push({ name: name, price: price, qty: 1 });
    } else {
        cart[place].qty = cart[place].qty + 1;
    }

    showCart();
}

function changeQty(place, change) {
    cart[place].qty = cart[place].qty + change;

    if (cart[place].qty <= 0) {
        cart.splice(place, 1);
    }

    showCart();
}

function showCart() {
    var list = "";
    var mini = "";
    var count = 0;

    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        count = count + item.qty;

        list = list + "<div class='cart-item'>";
        list = list + "<span>" + item.name + " (₱" + item.price + ")</span>";
        list = list + "<span>";
        list = list + "<button onclick='changeQty(" + i + ", -1)'>-</button> ";
        list = list + item.qty + " ";
        list = list + "<button onclick='changeQty(" + i + ", 1)'>+</button>";
        list = list + "</span>";
        list = list + "</div>";

        mini = mini + "<p>" + item.qty + " x " + item.name + " - ₱" + (item.price * item.qty) + "</p>";
    }

    var total = getTotal();

    if (cart.length == 0) {
        list = "<p>Your cart is empty. Add something from the menu!</p>";
        mini = "<p>Your cart is empty.</p>";
    } else {
        mini = mini + "<p><strong>Total: ₱" + total + "</strong></p>";
    }

    setText("cart-items", list);
    setText("mini-cart", mini);
    setText("cart-total", "₱" + total);
    setText("cart-count", count);
    setText("pay-amount", "₱" + total);
}

function showCheckout() {
    if (cart.length == 0) {
        alert("Your cart is empty. Please add something first.");
        return;
    }
    show("checkout");
    document.getElementById("checkout").scrollIntoView();
}

function showAddress() {
    if (getChoice("delivery") == "Delivery") {
        show("address-box");
    } else {
        hide("address-box");
    }
}

function showPayment() {
    var payment = getChoice("payment");

    if (payment == "Cash") {
        hide("pay-box");
        return;
    }

    show("pay-box");
    setText("pay-method", payment);
    setText("pay-name", accountName);

    if (payment == "GCash") {
        setText("pay-number", gcashNumber);
    } else {
        setText("pay-number", mayaNumber);
    }
}

function placeOrder() {
    var name = getValue("customer-name");
    var phone = getValue("customer-phone");
    var address = getValue("customer-address");
    var reference = getValue("customer-ref");
    var delivery = getChoice("delivery");
    var payment = getChoice("payment");

    if (name == "" || phone == "") {
        alert("Please type your name and phone number.");
        return;
    }
    if (delivery == "Delivery" && address == "") {
        alert("Please type your delivery address.");
        return;
    }
    if (payment != "Cash" && reference == "") {
        alert("Please type the reference number from your " + payment + " receipt.");
        return;
    }

    var message = "Thank you, " + name + "!\n\nYour order:\n";
    for (var i = 0; i < cart.length; i++) {
        message = message + cart[i].qty + " x " + cart[i].name + "\n";
    }
    message = message + "\nTotal: ₱" + getTotal();
    message = message + "\nGet it by: " + delivery;
    if (delivery == "Delivery") {
        message = message + "\nAddress: " + address;
    }
    message = message + "\nPayment: " + payment;
    if (payment != "Cash") {
        message = message + "\nReference no.: " + reference;
        message = message + "\n(We will check your payment before we prepare your order.)";
    }
    message = message + "\nPhone: " + phone;
    alert(message);

    cart = [];
    document.getElementById("customer-name").value = "";
    document.getElementById("customer-phone").value = "";
    document.getElementById("customer-address").value = "";
    document.getElementById("customer-ref").value = "";
    hide("checkout");
    showCart();
}

showCart();