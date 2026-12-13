var form = document.getElementById("pizzaform");
var qtyinput = document.getElementById("pizzaqty")

function calculateorder() {
    var sizes = document.getElementsByName("size");
    var selectedSize = "";
    var baseprice = 0;

    for (var i = 0; i < sizes.length; i++) {
        if (sizes[i].checked) {
            selectedSize = sizes[i].value;
            baseprice = Number(sizes[i].getAttribute("data-price"));
        }
    }

    var toppings = document.getElementsByName("toppings");
    var chosentoppings = [];
    var toppingprice = 1.50;

    for (var j = 0; j < toppings.length; j++) {
        if (toppings[j].checked) {
            chosentoppings.push(toppings[j].value);
        }
    }

    var quantity = Number(qtyinput.value);
    if (quantity < 1) {
        quantity = 1;
    }

    var toppingscost = chosentoppings.length * toppingprice;
    var totalprice = (baseprice + toppingscost) * quantity;

    if (chosentoppings.length > 0) {
        document.getElementById("displaytoppings").textContent = chosentoppings.join(", ");
    } else {
        document.getElementById("displaytoppings").textContent = "none";
    }

    document.getElementById("displaysize").textContent = selectedSize;
    document.getElementById("displaytotal").textContent = totalprice.toFixed(2);
}

form.addEventListener("change", calculateorder);
qtyinput.addEventListener("input", calculateorder);

form.addEventListener("submit", function(event) {
    event.preventDefault();
    var customername = document.getElementById("custname").value;
    var total = document.getElementById("displaytotal").textContent;
    alert("Thank you, " + customername + "! Your order total is $" + total + ".");
});
    calculateorder();
