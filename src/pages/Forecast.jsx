import axios from "axios";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Forecast.css";
import { useCity } from "../context/CityContext";

export default function ForecastPage(){
    const [city] = useCity();
    const [forecast, setForecast] = useState(null);

    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=7&aqi=no&alerts=no`;
    
    const getForecast = async () => {
        try {
            const response = await axios.get(url);
            setForecast(response.data);
        } catch (err) {
            console.error("Error getting forecast:", err)
        }
    };

    useEffect(() => {
        getForecast();
    }, [city]);

    if(!forecast) return <p className="loading">Loading forecast...</p>

    return (
        <div className="forecast-page">
            <h1 className="forecast-title">7-Day Forecast for {forecast.location.name}</h1>
            <div className="forecast-grid"> 
                {forecast.forecast.forecastday.map((day) => (
                <div key={day.date} className="forecast-card"> 
                    <h3 className="forecast-date">
                        {new Date(day.date).toLocaleDateString("en-US", {
                            weekday: "long",
                            month: "short",
                            day: "numeric",
                        })}
                    </h3>
                    <img src={day.day.condition.icon} alt={day.day.condition.text} className="forecast-icon"/>

                    <p className="forecast-condition">{day.day.condition.text}</p>
                    <div className="temp-range">
                        <p className="high">↑ {Math.round(day.day.maxtemp_f)}°F</p>
                        <p className="low">↓ {Math.round(day.day.mintemp_f)}°F</p>
                    </div>
                    <p className="humidity">💧 {day.day.avghumidity}% Humidity</p>
                </div>
            ))}
            </div>  
        </div>
    )
}