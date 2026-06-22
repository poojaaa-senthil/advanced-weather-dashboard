const API_KEY = "5278d0390e43d7e67557e9ffc452b204";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const weather = document.getElementById("weather");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const closeBtn = document.getElementById("closeBtn");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function(e){
    if(e.key==="Enter"){
        getWeather();
    }
});

closeBtn.addEventListener("click",()=>{

    weather.classList.add("hidden");
    closeBtn.classList.add("hidden");
    cityInput.value="";
    error.textContent="";
});

async function getWeather(){

    const city=cityInput.value.trim();

    if(city===""){
        error.textContent="Please enter a city name";
        return;
    }

    loading.style.display="block";
    weather.classList.add("hidden");
    error.textContent="";

    try{

        const response=await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data=await response.json();

        document.getElementById("cityName").textContent=
        `${data.name}, ${data.sys.country}`;

        document.getElementById("temp").textContent=
        `${Math.round(data.main.temp)}°C`;

        document.getElementById("desc").textContent=
        data.weather[0].description;

        document.getElementById("icon").src=
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

        document.getElementById("icon").alt=
        data.weather[0].description;

        document.getElementById("feels").textContent=
        `${Math.round(data.main.feels_like)}°C`;

        document.getElementById("humidity").textContent=
        `${data.main.humidity}%`;

        document.getElementById("wind").textContent=
        `${data.wind.speed} m/s`;

        document.getElementById("pressure").textContent=
        `${data.main.pressure} hPa`;

        document.getElementById("visibility").textContent=
        `${(data.visibility/1000).toFixed(1)} km`;

        document.getElementById("cloud").textContent=
        `${data.clouds.all}%`;

        document.getElementById("sunrise").textContent=
        new Date(data.sys.sunrise*1000).toLocaleTimeString([],{
            hour:"2-digit",
            minute:"2-digit"
        });

        document.getElementById("sunset").textContent=
        new Date(data.sys.sunset*1000).toLocaleTimeString([],{
            hour:"2-digit",
            minute:"2-digit"
        });

        document.getElementById("date").textContent=
        new Date().toLocaleString();

        weather.classList.remove("hidden");
        closeBtn.classList.remove("hidden");

    }

    catch(err){

        error.textContent=err.message;

    }

    finally{

        loading.style.display="none";

    }

}