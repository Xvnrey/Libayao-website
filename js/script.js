
var cart = [];


function addToCart(name, price) {

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name == name) {
            cart[i].qty = cart[i].qty + 1;
            showCart();
            return;
        }
    }


    cart.push({ name: name, price: price, qty: 1 });
    showCart();
}



function changeQty(index, change) {
    cart[index].qty = cart[index].qty + change;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    showCart();
}


function showCart() {
    var html = "";
    var total = 0;
    var count = 0;

    if (cart.length == 0) {
        html = "<p>Your cart is empty. Add something from the menu!</p>";
    }


    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];

        total = total + item.price * item.qty;
        count = count + item.qty;

        html = html +
            "<div class='cart-item'>" +
                "<span>" + item.name + " (₱" + item.price + ")</span>" +
                "<span>" +
                    "<button onclick='changeQty(" + i + ", -1)'>-</button> " +
                    item.qty + " " +
                    "<button onclick='changeQty(" + i + ", 1)'>+</button>" +
                "</span>" +
            "</div>";
    }

    document.getElementById("cart-items").innerHTML = html;
    document.getElementById("cart-total").innerHTML = "₱" + total;
    document.getElementById("cart-count").innerHTML = count;
}



function getChoice(groupName) {
    var choices = document.getElementsByName(groupName);

    for (var i = 0; i < choices.length; i++) {
        if (choices[i].checked) {
            return choices[i].value;
        }
    }
}



function showCheckout() {
    if (cart.length == 0) {
        alert("Your cart is empty. Please add something first.");
        return;
    }

    document.getElementById("checkout").style.display = "block";
    document.getElementById("checkout").scrollIntoView();
}



function showAddress() {
    if (getChoice("delivery") == "Delivery") {
        document.getElementById("address-box").style.display = "block";
    } else {
        document.getElementById("address-box").style.display = "none";
    }
}


function placeOrder() {
    var name = document.getElementById("customer-name").value;
    var phone = document.getElementById("customer-phone").value;
    var address = document.getElementById("customer-address").value;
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

    var message = "Thank you, " + name + "!\n\nYour order:\n";
    var total = 0;

    for (var i = 0; i < cart.length; i++) {
        message = message + cart[i].qty + " x " + cart[i].name + "\n";
        total = total + cart[i].price * cart[i].qty;
    }

    message = message + "\nTotal: ₱" + total;
    message = message + "\nGet it by: " + delivery;

    if (delivery == "Delivery") {
        message = message + "\nAddress: " + address;
    }

    message = message + "\nPayment: " + payment;
    message = message + "\nPhone: " + phone;

    alert(message);

    cart = [];
    document.getElementById("customer-name").value = "";
    document.getElementById("customer-phone").value = "";
    document.getElementById("customer-address").value = "";
    document.getElementById("checkout").style.display = "none";
    document.getElementById("address-box").style.display = "none";
    showCart();
}


showCart();