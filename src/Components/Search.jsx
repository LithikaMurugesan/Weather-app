import React, { useState } from "react";

const backgroundClasses = {
  clear: "bg-gradient-to-br from-blue-500 to-yellow-300",
  cloudy: "bg-gradient-to-br from-gray-400 to-gray-600",
  rainy: "bg-gradient-to-br from-blue-800 via-gray-700 to-gray-900",
  drizzle: "bg-gradient-to-br from-indigo-400 via-blue-300 to-indigo-600",
  fog: "bg-gradient-to-br from-gray-300 via-gray-500 to-gray-700",
  default: "bg-gradient-to-br from-indigo-900 to-gray-900",
};

const Search = ({ onSearch, weatherData, background }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() !== "") {
      onSearch(city);
      setCity("");
    }
  };

  return (
    <div
      className={`${backgroundClasses[background]} min-h-screen flex items-center justify-center px-2 md:px-4 py-6 transition-all duration-500`}>
      <form onSubmit={handleSubmit} className="w-full md:max-w-md">
       
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg shadow-md p-5 w-full relative h-[416px]">
          <div className="flex flex-col md:flex-row justify-center mb-4 gap-2">
            <input
              placeholder="Enter City Name"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="bg-[#F1F5F9] focus:ring-1 rounded w-full h-10 px-4 py-2"
            />
            <button
              className="text-white bg-[#FACC15] h-10 rounded w-full md:w-40 hover:cursor-pointer transition-all"type="submit">
              Search
            </button>
          </div>

          {weatherData && (
            <div>
              <div className="flex flex-col items-center p-4 text-center">
                <img src={weatherData.icon} className="w-20 h-20"/>
                <p className="text-white text-xl font-semibold mt-2">
                  {weatherData.city}
                </p>
                <p className="text-white text-lg">{weatherData.description}</p>
                <p className="text-white text-lg">
                  Temp: {weatherData.temperature}°C
                </p>
              </div>

            
              <div className="absolute bottom-4 left-0 right-0 px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0">
             
                <div className="flex items-center space-x-2">
                  <img src="/humidity.png" className="w-8 h-8"/>
                  <p className="text-white text-sm md:text-base">
                 Humidity: {weatherData.humidity}%
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <img src="/windspeed.png"className="w-8 h-8"/>
                  <p className="text-white text-sm md:text-base">
                    Wind: {weatherData.windspeed} km/h
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default Search;
