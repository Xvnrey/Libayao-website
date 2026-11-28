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
    var list = "";   
    var mini = "";   
    var total = 0;
    var count = 0;

    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        total = total + item.price * item.qty;
        count = count + item.qty;

        list = list + "<div class='cart-item'><span>" + item.name + " (₱" + item.price + ")</span><span>" +
               "<button onclick='changeQty(" + i + ", -1)'>-</button> " + item.qty +
               " <button onclick='changeQty(" + i + ", 1)'>+</button></span></div>";
        mini = mini + "<p>" + item.qty + " x " + item.name + " - ₱" + (item.price * item.qty) + "</p>";
    }

    if (cart.length == 0) {
        list = "<p>Your cart is empty. Add something from the menu!</p>";
        mini = "<p>Your cart is empty.</p>";
    } else {
        mini = mini + "<p><strong>Total: ₱" + total + "</strong></p>";
    }

    document.getElementById("cart-items").innerHTML = list;
    document.getElementById("mini-cart").innerHTML = mini;
    document.getElementById("cart-total").innerHTML = "₱" + total;
    document.getElementById("cart-count").innerHTML = count;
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
    var delivery = document.querySelector("input[name='delivery']:checked").value;
    if (delivery == "Delivery") {
        document.getElementById("address-box").style.display = "block";
    } else {
        document.getElementById("address-box").style.display = "none";
    }
}

function placeOrder() {
    var name = document.getElementById("customer-name").value;
    var phone = document.getElementById("customer-phone").value;
    var address = document.getElementById("customer-address").value;
    var delivery = document.querySelector("input[name='delivery']:checked").value;
    var payment = document.querySelector("input[name='payment']:checked").value;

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
    message = message + "\nTotal: ₱" + total + "\nGet it by: " + delivery;
    if (delivery == "Delivery") {
        message = message + "\nAddress: " + address;
    }
    message = message + "\nPayment: " + payment + "\nPhone: " + phone;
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