import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  //const [count, setCount] = useState(0)
  const [city, setCity] = useState(null);
  const [searchCity, setSearchCity] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  //const [temp,setTemp]=useState("");

  async function getWeather(searchCity) {
    setIsLoading(true);
    try {
      const response = await axios.get(
        "https://api.weatherapi.com/v1/current.json",
        {
          params: {
            key: "a50ad954173e420a8df160132253105",
            q: searchCity,
          },
        }
      );

      const data = await response.data;
      setCity(data);
      //setTemp(data.current.temp_c);
      //console.log(data.current);
    } catch (error) {
      console.error("Failed to fetch weather data. " + error.message);
      alert("Failed to fetch weather data");
    }
    setIsLoading(false);
  }

  const handleSearch = () => {
    getWeather(searchCity);
  };
  // useEffect(() => {
  //   getWeather();
  // }, []);

  //console.log("Temp:......", temp);
  return (
    <>
      <div className="bg-sky-200 h-screen">
        <div className="flex gap-4 justify-center items-center pt-10">
          <input
            type="text"
            placeholder="Enter City"
            className="bg-white p-2 rounded-xl text-gray-500"
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
          ></input>
          <button
            onClick={handleSearch}
            className="bg-green-400 text-white rounded-xl font-semibold text-xl px-8 py-2"
          >
            Search
          </button>
        </div>
        {isLoading && (
          <div className="flex justify-center items-center">
            <p className="text-lg font-semibold text-sky-800">
              Loading data...
            </p>
          </div>
        )}

        {!isLoading && city && (
          <div className="weather-cards flex justify-center items-center my-10 gap-10 py-10">
            <div className="weather-card flex flex-col border-2 border-gray-100 text-sky-500 gap-2 w-40 h-20 justify-center bg-white rounded-xl justify-center items-center py-2 shadow-xl/30">
              <h3 className="text-lg font-semibold">Temperature</h3>
              <p>{`${city.current?.temp_c} °C`}</p>
            </div>
            <div className="weather-card flex flex-col border-2 border-gray-100 text-sky-500 gap-2 w-40 h-20 justify-center bg-white rounded-xl justify-center items-center py-2 shadow-xl/30">
              <h3 className="text-lg font-semibold">Humidity</h3>
              <p>{city.current?.humidity}%</p>
            </div>
            <div className="weather-card flex flex-col border-2 border-gray-100 text-sky-500 gap-2 w-40 h-20 justify-center bg-white rounded-xl justify-center items-center py-2 shadow-xl/30">
              <h3 className="text-lg font-semibold">Condition</h3>
              <p>{city.current?.condition?.text}</p>
            </div>
            <div className="weather-card flex flex-col border-2 border-gray-100 text-sky-500 gap-2 w-40 h-20 justify-center bg-white rounded-xl justify-center items-center py-2 shadow-xl/30">
              <h3 className="text-lg font-semibold">Wind Speed</h3>
              <p>{city.current?.wind_kph}kph</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
