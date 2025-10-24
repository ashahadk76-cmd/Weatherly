const cityName = document.querySelector("#city");
const searchBtn = document.querySelector("#search");
const weatherImage = document.querySelector("#weather-image");
const temperature = document.querySelector(".temprature");
const desc = document.querySelector(".description");
const pressure = document.querySelector(".pressure");
const humidity = document.querySelector(".humidity");
const windSpeed = document.querySelector(".wind-speed");
const weatherBody = document.querySelector(".weather-body");
const weatherInfo = document.querySelector(".weather-info");
const windBox = document.querySelector(".wind-box");
const locationNotFound = document.querySelector(".location-not-found");
const country = document.querySelector(".country");

async function getWeather(city) {
  const apiKey = "737fe37b14b4cd3efd3817e953ea39db";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    // If city not found
    if (data.cod === "404") {
      weatherBody.style.display = "none";
      weatherInfo.style.display = "none";
      windBox.style.display = "none";
      locationNotFound.style.display = "flex";
      return;
    }

    // Hide error
    locationNotFound.style.display = "none";

    // Show main weather info
    weatherBody.style.display = "flex";
    weatherInfo.style.display = "flex";
    windBox.style.display = "flex";

    // Fill data
    country.innerText = data.sys?.country || "";
    temperature.innerText = `${Math.round(data.main.temp - 273.15)}°C`;
    desc.innerText = data.weather[0].description;
    humidity.innerText = `${data.main.humidity}%`;
    windSpeed.innerText = `${data.wind.speed} km/h`;
    pressure.innerText = `${data.main.pressure * 100} Pa`;

    // Weather icon logic
    switch (data.weather[0].main) {
      case "Clear":
        weatherImage.src = "./assets/clear.png";
        break;
      case "Clouds":
        weatherImage.src = "./assets/cloud.png";
        break;
      case "Mist":
        weatherImage.src = "./assets/mist.png";
        break;
      case "Rain":
        weatherImage.src = "./assets/rain.png";
        break;
      case "Snow":
        weatherImage.src = "./assets/snow.png";
        break;
      default:
        weatherImage.src = "./assets/404.png";
        break;
    }
  } catch (error) {
    console.error("Error fetching weather:", error);
    weatherBody.style.display = "none";
    weatherInfo.style.display = "none";
    windBox.style.display = "none";
    locationNotFound.style.display = "flex";
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityName.value.trim();
  if (city) getWeather(city);
});

