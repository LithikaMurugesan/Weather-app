import React, { useState, useEffect } from "react";
import axios from "axios";
import Search from "./Search";
const weatherDescriptions = {
  0: { text: "Sunny", icon: "/sun.png", bg: "clear" },
  1: { text: "Mainly Clear", icon: "/sun.png", bg: "clear" },
  2: { text: "Partly Cloudy", icon: "/p-cloud.png", bg: "cloudy" },
  3: { text: "Overcast", icon: "/overcaste.png", bg: "cloudy" },
  61: { text: "Rainy", icon: "/rain.png", bg: "rainy" },
  63: { text: "Moderate Rain", icon: "/rain.png", bg: "rainy" },
  65: { text: "Heavy Rain", icon: "/heavy.png", bg: "rainy" },
  45: { text: "Fog", icon: "/fog.png", bg: "fog" },
  51: { text: "Drizzle", icon: "/drizzle.png", bg: "drizzle" },
};

const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [background, setBackground] = useState("default");

  const fetchWeatherCity = async (city) => {
    try {
      const geoResponse = await axios.get("https://geocoding-api.open-meteo.com/v1/search", {
        params: { name: city, count: 1 },
      });

      const location = geoResponse.data.results?.[0];   
      if (!location) {
        alert("City not found!");
        return;
      }

      const { latitude, longitude, name } = location;

      const weatherResponse = await axios.get("https://api.open-meteo.com/v1/forecast", {
        params: {
          latitude,
          longitude,
          current: "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code",
          timezone: "auto",
        },
      });

      const current = weatherResponse.data.current;
      const code = current.weather_code;
      const match = weatherDescriptions[code] || { text: "cloudy", icon: "/windy.png", bg: "cloudy" };

      const weather = {
        city: name, 
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        windspeed: current.wind_speed_10m,
        code: code,
        description: match.text,
        icon: match.icon,
      };

      setWeatherData(weather);
      setBackground(match.bg);
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    }
  };

 
  const fetchLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;

          try {
           
            const locationRes = await axios.get(
              `https://api.bigdatacloud.net/data/reverse-geocode-client`,
              {
                params: {
                  latitude,
                  longitude,
                 
                },
              }
            );

            const cityName = locationRes.data.locality || locationRes.data.city || "Unknown Location";

            
            const weatherResponse = await axios.get("https://api.open-meteo.com/v1/forecast", {
              params: {
                latitude,
                longitude,
                current: "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code",
                timezone: "auto",
              },
            });

            const current = weatherResponse.data.current;
            const code = current.weather_code;
            const match = weatherDescriptions[code] || { text: "Unknown", icon: "/default.png", bg: "default" };

            const weather = {
              city: cityName, 
              temperature: current.temperature_2m,
              humidity: current.relative_humidity_2m,
              windspeed: current.wind_speed_10m,
              code: code,
              description: match.text,
              icon: match.icon,
            };

            setWeatherData(weather);
            setBackground(match.bg);
          } catch (error) {
            console.error("Error fetching location/weather:", error);
            alert("Failed to get city name or weather data.");
          }
        },
        (error) => {
          alert("Unable to retrieve your location.");
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  useEffect(() => {
    fetchLocation(); 
  }, []);

  return <Search onSearch={fetchWeatherCity} weatherData={weatherData} background={background} />;
};

export default Weather;
