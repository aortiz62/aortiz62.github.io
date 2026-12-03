const btn = document.getElementById("btn");
const output = document.getElementById("output");

btn.addEventListener("click", function() {
    let url = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m";

    fetch(url)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        let temp = data.current.temperature_2m;
        let wind = data.current.wind_speed_10m;

        let card = document.createElement("div");
       card.className = "card";

        let p1 = document.createElement("p");
         p1.textContent = "temp: " + temp + "°F";

        let p2 = document.createElement("p");
        p2.textContent = "wind: " + wind + " mph";

        card.appendChild(p1);
        card.appendChild(p2);
        output.appendChild(card);
    });
});