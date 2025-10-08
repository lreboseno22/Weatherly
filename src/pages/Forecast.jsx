import axios from "axios";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ForecastPage(){
    const { city } = useParams();
    const [forecast, setForecast] = useState(null);

    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=7&aqi=no&alerts=no`;
    
    const getForecast = async () => {
        try {
            const response = await axios.get(url);
            console.log(response.data);
            setForecast(response.data);
        } catch (err) {
            console.error("Error getting forecast:", err)
        }
    };

    useEffect(() => {
        getForecast();
    }, [city]);

    if(!forecast) return <p>Loading forecast...</p>

    return (
        <div>
            <h1>Forecast for {forecast.location.name}</h1>
            {forecast.forecast.forecastday.map((day) => (
                <div key={day.date}> 
                    <h3>{day.date}</h3>
                    <p>{day.day.condition.text}</p>
                    <p>High: {day.day.maxtemp_f}°</p>
                    <p>Low: {day.day.mintemp_f}°</p>
                </div>
            ))}
        </div>
    )
}