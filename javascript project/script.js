"use strict";

// API key and URL for OpenWeatherMap API
const apiKey = "2653a44b20ee4aa63d4eb6629836c688";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// Selecting DOM elements
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

// Function to check weather information for a given city
async function checkWeather(city) {
  // Fetch weather data from the OpenWeatherMap API
  const response = await fetch(apiUrl + city + "&appid=" + apiKey);

  // Check if the response is successful
  if (!response.ok) {
    // Display error message if city not found
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    // Parse JSON data from the response
    const data = await response.json();

    // Display weather information in the DOM
    document.querySelector(".city").innerHTML = `${data.name}, ${data.sys.country}`;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    // Capitalize the first letter of the weather description
    const description = data.weather[0].description;
    document.querySelector(".weather-description").innerHTML = capitalizeFirstLetter(description);

    // Set the weather icon based on the main weather condition
    if (data.weather[0].main == "Snow") {
      weatherIcon.src = "images/snow.png";
    } else if (data.weather[0].main == "Clouds") {
      weatherIcon.src = "images/clouds.png";
    } else if (data.weather[0].main == "Clear") {
      weatherIcon.src = "images/clear.png";
    } else if (data.weather[0].main == "Rain") {
      weatherIcon.src = "images/rain.png";
    } else if (data.weather[0].main == "Drizzle") {
      weatherIcon.src = "images/drizzle.png";
    } else if (data.weather[0].main == "Mist") {
      weatherIcon.src = "images/mist.png";
    }

    // Display weather information and hide error message
    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  }
}

// Function to capitalize the first letter of a string
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// Event listener for the search button
searchBtn.addEventListener("click", () => {
  // Trigger the checkWeather function with the value entered in the search box
  checkWeather(searchBox.value);
});

// You may want to call checkWeather with a default city or handle the case when no city is provided
// checkWeather("Lagos");
