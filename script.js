const apiKey = "37beb7757d8a14a6f07b132c68b404d2"; // ← Replace with your OpenWeatherMap API key

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeather(city);
});

async function getWeather(city) {
  const weatherAPI = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
  const forecastAPI = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

  const [weatherRes, forecastRes] = await Promise.all([
    fetch(weatherAPI),
    fetch(forecastAPI),
  ]);

  const weatherData = await weatherRes.json();
  const forecastData = await forecastRes.json();

  if (weatherData.cod === "404") {
    alert("City not found!");
    return;
  }

  showWeather(weatherData);
  showForecast(forecastData);
}

function showWeather(data) {
  document.getElementById("weatherInfo").classList.remove("hidden");
  document.querySelector(".forecast-title").classList.remove("hidden");
  document.getElementById("forecast").classList.remove("hidden");

  const { name, sys, main, weather, wind, visibility } = data;
  document.getElementById("cityName").textContent = `${name}, ${sys.country}`;
  document.getElementById("dateTime").textContent = new Date().toLocaleString();
  document.getElementById("temperature").textContent = `${Math.round(main.temp)}°C`;
  document.getElementById("description").textContent = weather[0].description;
  document.getElementById("humidity").textContent = `${main.humidity}%`;
  document.getElementById("wind").textContent = `${wind.speed} m/s`;
  document.getElementById("visibility").textContent = `${visibility / 1000} km`;
  document.getElementById("pressure").textContent = `${main.pressure} mb`;
}

function showForecast(data) {
  const forecastContainer = document.getElementById("forecast");
  forecastContainer.innerHTML = "";

  const daily = {};

  data.list.forEach((item) => {
    const date = new Date(item.dt_txt).toLocaleDateString("en-US", {
      weekday: "long",
    });
    if (!daily[date]) {
      daily[date] = item;
    }
  });

  Object.values(daily).slice(0, 5).forEach((item) => {
    const day = new Date(item.dt_txt).toLocaleDateString("en-US", {
      weekday: "long",
    });
    const icon = item.weather[0].icon;
    const tempMin = Math.round(item.main.temp_min);
    const tempMax = Math.round(item.main.temp_max);
    const rain = item.pop * 100;

    const box = document.createElement("div");
    box.classList.add("forecast-box");
    box.innerHTML = `
      <h4>${day}</h4>
      <img src="https://openweathermap.org/img/wn/${icon}.png" alt="">
      <p>${tempMax}° / ${tempMin}°</p>
      <p>${rain.toFixed(0)}% rain</p>
    `;
    forecastContainer.appendChild(box);
  });
}
