const apiKey = "YOUR_API_KEY";

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    const weatherBox = document.getElementById("weatherResult");
    const error = document.getElementById("error");

    if(city === ""){
        error.innerText = "Please enter a city name";
        return;
    }

    try{

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").innerText =
            data.name + ", " + data.sys.country;

        document.getElementById("temperature").innerText =
            Math.round(data.main.temp) + "°C";

        document.getElementById("description").innerText =
            data.weather[0].description;

        document.getElementById("humidity").innerText =
            data.main.humidity + "%";

        document.getElementById("wind").innerText =
            data.wind.speed + " km/h";

        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        weatherBox.style.display = "block";
        error.innerText = "";

    }catch(err){
        weatherBox.style.display = "none";
        error.innerText = err.message;
    }
}