// ===============================
// OpenWeather API Key
// ===============================

const API_KEY = "72f6f3af2abe8650aec80a75f8a94389";

// ===============================
// DOM Elements
// ===============================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const loader = document.getElementById("loader");
const errorBox = document.getElementById("errorBox");
const errorMessage = document.getElementById("errorMessage");

const cityName = document.getElementById("cityName");
const country = document.getElementById("country");
const weatherDescription = document.getElementById("weatherDescription");
const weatherIcon = document.getElementById("weatherIcon");

const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const recentCities = document.getElementById("recentCities");

// ===============================
// Date & Time
// ===============================

function updateClock() {

    const now = new Date();

    document.getElementById("date").innerHTML =
        now.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    document.getElementById("time").innerHTML =
        now.toLocaleTimeString();
}

updateClock();
setInterval(updateClock,1000);

// ===============================
// Search
// ===============================

searchBtn.addEventListener("click",()=>{

    getWeather(cityInput.value.trim());

});

cityInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        getWeather(cityInput.value.trim());

    }

});

// ===============================
// Fetch Weather
// ===============================

async function getWeather(city){

    if(city===""){

        showError("Please enter a city.");

        return;

    }

    loader.classList.remove("hidden");

    weatherCard.classList.add("hidden");

    errorBox.classList.add("hidden");

    try{

        const response = await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

        );

        if(!response.ok){

            throw new Error("City not found.");

        }

        const data = await response.json();

        displayWeather(data);

        saveRecent(city);

    }

    catch(error){

        showError(error.message);

    }

    finally{

        loader.classList.add("hidden");

    }

}

// ===============================
// Display Weather
// ===============================

function displayWeather(data){

    cityName.innerHTML = data.name;

    country.innerHTML = data.sys.country;

    weatherDescription.innerHTML =
        data.weather[0].description;

    temperature.innerHTML =
        Math.round(data.main.temp);

    feelsLike.innerHTML =
        Math.round(data.main.feels_like);

    humidity.innerHTML =
        data.main.humidity + "%";

    wind.innerHTML =
        data.wind.speed + " km/h";

    pressure.innerHTML =
        data.main.pressure + " hPa";

    visibility.innerHTML =
        (data.visibility/1000).toFixed(1) + " km";

    weatherIcon.src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    sunrise.innerHTML =
        convertTime(data.sys.sunrise);

    sunset.innerHTML =
        convertTime(data.sys.sunset);

    weatherCard.classList.remove("hidden");

    changeBackground(data.weather[0].main);

}

// ===============================
// Time Conversion
// ===============================

function convertTime(unix){

    return new Date(unix*1000).toLocaleTimeString([],{

        hour:"2-digit",

        minute:"2-digit"

    });

}

// ===============================
// Error
// ===============================

function showError(message){

    errorMessage.innerHTML=message;

    errorBox.classList.remove("hidden");

}

// ===============================
// Dynamic Background
// ===============================

function changeBackground(weather){

    switch(weather){

        case "Clear":

        document.body.style.background =
        "linear-gradient(135deg,#4facfe,#00f2fe)";
        break;

        case "Clouds":

        document.body.style.background =
        "linear-gradient(135deg,#757F9A,#D7DDE8)";
        break;

        case "Rain":

        document.body.style.background =
        "linear-gradient(135deg,#373B44,#4286f4)";
        break;

        case "Snow":

        document.body.style.background =
        "linear-gradient(135deg,#E6DADA,#274046)";
        break;

        case "Thunderstorm":

        document.body.style.background =
        "linear-gradient(135deg,#232526,#414345)";
        break;

        default:

        document.body.style.background =
        "linear-gradient(135deg,#0f172a,#2563eb)";

    }

}

// ===============================
// Recent Searches
// ===============================

function saveRecent(city){

    let cities =
    JSON.parse(localStorage.getItem("cities")) || [];

    cities = cities.filter(c=>c!==city);

    cities.unshift(city);

    cities = cities.slice(0,5);

    localStorage.setItem("cities",
    JSON.stringify(cities));

    loadRecent();

}

function loadRecent(){

    recentCities.innerHTML="";

    const cities =
    JSON.parse(localStorage.getItem("cities")) || [];

    cities.forEach(city=>{

        const btn=document.createElement("button");

        btn.className="city-btn";

        btn.innerHTML=city;

        btn.onclick=()=>getWeather(city);

        recentCities.appendChild(btn);

    });

}

loadRecent();

// ===============================
// Default City
// ===============================

getWeather("Delhi");