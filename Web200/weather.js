const btn = document.getElementById("btn");
const statusMsg = document.getElementById("status");
const output = document.getElementById("output");

btn.addEventListener("click", function() {
    let url = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m";

    statusMsg.textContent = "loading...";
    statusMsg.className = "";
    output.innerHTML = "";
    btn.disabled = true;

    fetch(url)
    .then(function(response) {
        if (!response.ok) {
            throw new Error("could not load weather");
        }
        return response.json();
    })
    .then(function(data) {
        statusMsg.textContent = "";

        let temp = data.current.temperature_2m;
        let wind = data.current.wind_speed_10m;

        let card = document.createElement("div");
       card.className = "card";

        let p1 = document.createElement("p");
         p1.textContent = "temp: " + temp + "°C";

        let p2 = document.createElement("p");
        p2.textContent = "wind: " + wind + " km/h";

        card.appendChild(p1);
        card.appendChild(p2);
        output.appendChild(card);

        btn.disabled = false;
    })
    .catch(function(err) {
        statusMsg.textContent = "error: " + err.message;
        statusMsg.className = "error";
        btn.disabled = false;
    });
});