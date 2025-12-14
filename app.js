const apiKey = "a64ecaeadf5a55ec61a2e62b69b9adec";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";


const weatherIcon = document.querySelector(".weather-icon");
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");



async function checkWeather(city) {

        try{
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        let data = await response.json();
       
        if(response.status == 404 ){
            throw new Error("city not found");
        }


        if(data.cod == 200){
            document.querySelector(".temp").innerText = Math.round(data.main.temp) + "°C";
            document.querySelector(".city").innerText = data.name;
            document.querySelector(".humidity").innerText = data.main.humidity + "%";
            document.querySelector(".wind").innerText = data.wind.speed + " km/h";


            switch (data.weather[0].main) {
                case "Clouds": weatherIcon.src = "clouds.png"; break;
                case "Rain": weatherIcon.src = "rain.png"; break;
                case "Drizzle": weatherIcon.src = "drizzle.png"; break;
                case "Mist": weatherIcon.src = "mist.png"; break;
                case "Snow": weatherIcon.src = "snow.png"; break;
                case "Clear": weatherIcon.src = "clear.png"; break;
                default: weatherIcon.src = "clear.png";
            }

            document.querySelector(".weather").style.display = "block";
            document.querySelector(".error").style.display = "none";
        }
        

    }
    catch(error){
        document.querySelector(".error").innerText = error.message;
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";

        }

    }


searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

