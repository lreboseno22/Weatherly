import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css"

export default function HomePage(){
    const [city, setCity] = useState("New York"); // default city being NY just for testing but will add functionality to find users location to determine weather near them
    const [weather, setWeather] = useState(null);

    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

    const getWeather = async () => {
        try {
            const response = await axios.get(url);
            // console.log(response.data)
            setWeather(response.data);
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        getWeather()
    }, [])

    return (
        <div className="home">
            {weather ? (
                <div className="weather-card">
                        <h1 className="title">Current Weather</h1>
                        <h2 className="city">{weather.location.name}</h2>
                    <div className="weather-info">
                        <img src={weather.current.condition.icon} alt={weather.current.condition.text} className="weather-icon" />
                        <div className="temp">{weather.current.temp_f}°F</div>
                        <p className="condition">{weather.current.condition.text}</p>
                    </div>
                    <div className="details">
                        <p>Feels like: {weather.current.feelslike_f}°F</p>
                        <p>Humiditiy: {weather.current.humidity}%</p>
                        <p>Wind: {weather.current.wind_mph} mph</p>
                    </div>
                    <Link key={weather.location.name} to={`/forecast/${weather.location.name}`} className="forecast-link"> View 7-day Forecast</Link>
                </div>
            ) : (
                <p className="loading">Loading weather...</p>
            )}
        </div>
    )
}