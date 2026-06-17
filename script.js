const API_KEY = "7901a1770ec9014d730de1c8431b6916";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");

async function getWeather(city){

    try{

        weatherCard.innerHTML = "<p>Loading...</p>";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);

    }
    catch(error){

        weatherCard.innerHTML = `
            <p class="error">
                ${error.message}
            </p>
        `;
    }
}

function displayWeather(data){

    const cityName = data.name;
    const country = data.sys.country;

    const temperature = data.main.temp;
    const humidity = data.main.humidity;

    const windSpeed = data.wind.speed;

    const description = data.weather[0].description;

    weatherCard.innerHTML = `
        <h2>${cityName}, ${country}</h2>

        <p><strong>Temperature:</strong>
        ${temperature} °C</p>

        <p><strong>Humidity:</strong>
        ${humidity}%</p>

        <p><strong>Wind Speed:</strong>
        ${windSpeed} m/s</p>

        <p><strong>Condition:</strong>
        ${description}</p>
    `;
}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city){
        getWeather(city);
    }
});

cityInput.addEventListener("keypress", (e) => {

    if(e.key === "Enter"){

        const city = cityInput.value.trim();

        if(city){
            getWeather(city);
        }
    }
});