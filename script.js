const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");
const weatherContainer = document.querySelector("#weatherContainer");

const lastCity = localStorage.getItem("lastCity");
if (lastCity) {
  searchInput.value = lastCity;
  searchWeather();
}

async function searchWeather() {
  const cityName = searchInput.value.trim();

  if (cityName === "") {
    weatherContainer.innerHTML = "<h2>Please Enter CityName</h2>";
    return;
  }
  weatherContainer.innerHTML = `<div class="loader></div>`;
  localStorage.setItem("lastCity", cityName);
  const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=c0a281f57a574d51b8e63946261006&q=${cityName}`,
  );
  const data = await response.json();
  console.log(data);
  if (data.error) {
    weatherContainer.innerHTML = "<h2>City Not Found</h2>";
    return;
  }
  console.log(data.current.condition.text);

  weatherContainer.innerHTML = `<h2>
    ${data.location.name}</h2>
    <img class="weather-icon" src="${data.current.condition.icon}"/>
    <p class="temperature">Temperature: ${data.current.temp_c} °c</p>
    <p>Humidity: ${data.current.humidity} %</p>
    <p>WindSpeed: ${data.current.wind_kph} m/s</p>
    <p>Condition: ${data.current.condition.text}</p>`;
}
searchBtn.addEventListener("click", searchWeather);
searchInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    searchWeather();
  }
});
