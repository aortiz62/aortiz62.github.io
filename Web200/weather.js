const btn = document.getElementById("btn");

btn.addEventListener("click", function() {
    let url = "https://open-meteo.com";

    fetch(url)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        console.log(data);
    });
});