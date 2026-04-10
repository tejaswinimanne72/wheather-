const WEATHER_API_KEY = "dduSn48iqxLnJm2WH7u36DoBbrZQzBlb1vxeBEQoPI62WDZlcbgI1WnQ";

// Get Weather
async function getWeather() {
    const city = document.getElementById("cityInput").value || "Chennai";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = "🌡️ Temp: " + data.main.temp + "°C";
        document.getElementById("condition").innerText = "☁️ " + data.weather[0].main;
        document.getElementById("humidity").innerText = "💧 Humidity: " + data.main.humidity + "%";

    } catch (error) {
        alert("City not found!");
    }
}

// Auto load default weather
getWeather();