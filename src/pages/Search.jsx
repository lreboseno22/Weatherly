import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import "./Search.css"

export default function SearchPage(){
    const { city } = useParams();
    const [weather, setWeather] = useState(null)
    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

    useEffect(() => {
        const getWeather = async () => {
            try {
                const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;
                const response = await axios.get(url);
                setWeather(response.data);
            } catch (err) {
                console.error("Error getting city weather", err);
            }
        }
        getWeather();
    }, [city]);

    if(!weather) return <p>Loading weather for {city}...</p>

return (
    <div className="search-page">
        <h1>Weather in {weather.location.name}</h1>
        <div className="search-card">
            <img src={weather.current.condition.icon} />
            <h2>{weather.current.temp_f}°F</h2>
            <p>{weather.current.condition.text}</p>
            <p>Feels like: {weather.current.feelslike_f}°F</p>
            <p>Humidity: {weather.current.humidity}%</p>
            <p>Wind: {weather.current.wind_mph} mph</p>
        </div>
    </div>
)
}

