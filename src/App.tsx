import { useState } from "react";

type Weather = {
  city: string;
  temperature: number;
  condition: string;
  image: string;
};

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<Weather | null>(null);

  // Gets an image related to the searched city
  async function getCityImage(cityName: string) {
    try {
      const searchUrl =
        `https://en.wikipedia.org/w/api.php?action=query` +
        `&list=search` +
        `&srsearch=${encodeURIComponent(cityName)}` +
        `&format=json&origin=*`;

      const searchResponse = await fetch(searchUrl);
      const searchData = await searchResponse.json();

      const firstResult = searchData.query.search[0];

      if (!firstResult) {
        return "";
      }

      const pageTitle = firstResult.title;

      const imageUrl =
        `https://en.wikipedia.org/w/api.php?action=query` +
        `&prop=pageimages` +
        `&piprop=thumbnail` +
        `&pithumbsize=800` +
        `&titles=${encodeURIComponent(pageTitle)}` +
        `&format=json&origin=*`;

      const imageResponse = await fetch(imageUrl);
      const imageData = await imageResponse.json();

      const pages = imageData.query.pages;
      const page = Object.values(pages)[0] as {
        thumbnail?: {
          source: string;
        };
      };

      return page.thumbnail?.source || "";
    } catch (error) {
      console.error("Could not get city image:", error);
      return "";
    }
  }

  async function searchWeather() {
    if (city.trim() === "") {
      return;
    }

    const cityName = city.trim();

    const image = await getCityImage(cityName);

    // Temporary weather data for learning
    setWeather({
      city: cityName,
      temperature: 25,
      condition: "Sunny",
      image: image,
    });
  }

  return (
    <div className="app">
      <div className="weather-card">
        <h1>🌤️ Weather Checker</h1>

        <p className="subtitle">
          Check the weather of your city
        </p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                searchWeather();
              }
            }}
          />

          <button onClick={searchWeather}>
            Search
          </button>
        </div>

        {weather && (
          <div className="weather-result">

            {weather.image && (
              <img
                src={weather.image}
                alt={weather.city}
                className="city-image"
              />
            )}

            <h2>{weather.city}</h2>

            <div className="weather-icon">
              ☀️
            </div>

            <div className="temperature">
              {weather.temperature}°C
            </div>

            <p className="condition">
              {weather.condition}
            </p>

            <div className="details">
              <div className="detail-box">
                <span>💧</span>
                <p>Humidity</p>
                <strong>65%</strong>
              </div>

              <div className="detail-box">
                <span>💨</span>
                <p>Wind</p>
                <strong>12 km/h</strong>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default App;