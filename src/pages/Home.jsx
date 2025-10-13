import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css"

export default function HomePage(){
    const [city, setCity] = useState("New York"); 
    const [weather, setWeather] = useState(null);

    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

    const getUserCity = async () => {
       try {
         return new Promise((resolve) => {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const locationStr = `${latitude}, ${longitude}`;
                    resolve(locationStr);
                }, (err) => {
                    console.error("Geolocation error:", err)
                    resolve("New York");
                }
            )
         })
       } catch (err) {
        console.error("Error getting city:", err);
        return "New York";
       }
    }

    const getWeather = async () => {
        try {
            const detectedCity = await getUserCity();
            setCity(detectedCity);

            const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${detectedCity}&aqi=no`;
            const response = await axios.get(url);
            setWeather(response.data);
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        getWeather()
    }, [])

    const getBackgroundClass = () => {
        if(!weather) return "default-bg";

        const condition = weather.current.condition.text.toLowerCase();
        const isDay = weather.current.is_day === 1;

        if(condition.includes("sunny") || condition.includes("clear")){
            return isDay ? "sunny-day" : "clear-night";
        } else if(condition.includes("cloud")){
            return isDay ? "cloudy-day" : "cloudy-night";
        } else if(condition.includes("rain")){
            return "rainy"
        } else if(condition.includes("snow")){
            return "snowy";
        } else if(condition.includes("storm") || condition.includes("thunder")){
            return "stormy";
        } else {
            return "default-bg";
        }
    }

    return (
        <div className={`home ${getBackgroundClass()}`}>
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