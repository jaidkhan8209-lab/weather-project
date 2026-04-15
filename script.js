const apiKey = "cc09e7ad82490082228175531ab9cf9d";

async function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Enter city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.cod !== 200) {
            alert("City not found!");
            return;
        }

        document.getElementById("temp").innerText = data.main.temp + "°C";
        document.getElementById("desc").innerText = data.weather[0].description;
        document.getElementById("location").innerText = data.name + ", " + data.sys.country;

        document.getElementById("humidity").innerText = data.main.humidity + "%";
        document.getElementById("wind").innerText = data.wind.speed + " m/s";

        const condition = data.weather[0].main.toLowerCase();
        let emoji = "☀️";

        let bodyClass = "sunny";

        if (condition.includes("cloud")) { emoji = "☁️"; bodyClass = "cloudy"; }
        else if (condition.includes("rain")) { emoji = "🌧️"; bodyClass = "rainy"; }
        else if (condition.includes("clear")) { emoji = "☀️"; bodyClass = "sunny"; }
        else if (condition.includes("snow")) { emoji = "❄️"; bodyClass = "snowy"; }
        else if (condition.includes("thunder")) { emoji = "⛈️"; bodyClass = "thunder"; }

        document.body.className = bodyClass;
        document.getElementById("condition").innerText = emoji;

        const iconCode = data.weather[0].icon;
        document.getElementById("icon").innerHTML =
            `<img src="https://openweathermap.org/img/wn/${iconCode}@2x.png">`;

    } catch (error) {
        alert("Error fetching data!");
    }
}