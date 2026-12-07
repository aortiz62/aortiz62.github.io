var form = document.getElementById("pizzaForm");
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

    var quantity = Number(qtyinput.value);
    if (quantity < 1) {
        quantity = 1;
    }

    var totalprice = baseprice * quantity;

    document.getElementById("displaysize").textContent = selectedSize;
    document.getElementById("displaytotal").textContent = totalprice.toFixed(2);
}

form.addEventListener("change", calculateorder);
qtyinput.addEventListener("input", calculateorder);

calculateorder();

