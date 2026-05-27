const apiKey = "4b3e8b52443344a9ad360547262705";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", async () => {

  const city = document.getElementById("cityInput").value;

  try {

    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    document.getElementById("cityName").textContent =
      data.location.name;

    document.getElementById("temperature").textContent =
      `Temperature: ${data.current.temp_c} °C`;

    document.getElementById("humidity").textContent =
      `Humidity: ${data.current.humidity}%`;

    document.getElementById("wind").textContent =
      `Wind Speed: ${data.current.wind_kph} kph`;

    document.getElementById("condition").textContent =
      `Condition: ${data.current.condition.text}`;

    document.getElementById("errorMessage").textContent = "";

  } catch (error) {

    document.getElementById("errorMessage").textContent =
      error.message;

  }

});