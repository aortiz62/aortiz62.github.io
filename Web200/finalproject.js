var form = document.getElementById("pizzaform");
var qtyinput = document.getElementById("pizzaqty")

function loadmenu() {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", "finalproject.json", true);
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            var data = JSON.parse(xhr.responseText);

            var sizebox = document.getElementById("sizeoptions");
            var sizehtml = "";
            
            for (var i = 0; i < data.sizes.length; i++) {
                var checked = "";
                if (i ===0) {
                checked = "checked";
                }
                sizehtml = sizehtml + '<label><input type="radio" name="size" value="' + data.sizes[i].name + '" data-price="' + data.sizes[i].price + '" ' + checked + '> ' + data.sizes[i].name + ' ($' + data.sizes[i].price.toFixed(2) + ')</label><br>';
            }
            sizebox.innerHTML = sizehtml;

            var toppingbox = document.getElementById("toppingoptions");
            var toppinghtml = "";

            for (var j = 0; j < data.toppings.length; j++) {
                toppinghtml = toppinghtml + '<label><input type="checkbox" name="toppings" value="' + data.toppings[j].name + '"> ' + data.toppings[j].name + '</label><br>';

            }
            toppingbox.innerHTML = toppinghtml;
            
            calculateorder();
        }
    };

    xhr.send();
}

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
    var subtotal = (baseprice + toppingscost) * quantity;
    var tax = subtotal * 0.10;
    var totalprice = subtotal + tax;

    if (chosentoppings.length > 0) {
        document.getElementById("displaytoppings").textContent = chosentoppings.join(", ");
    } else {
        document.getElementById("displaytoppings").textContent = "none";
    }

    document.getElementById("displaysize").textContent = selectedSize;
    document.getelementById("displaysubtotal").textContent = subtotal.toFixed(2);
    document.getElementById("displaytax").textContent = tax.toFixed(2);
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

loadmenu();
