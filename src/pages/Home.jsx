import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
            {weather && (
                <div>
                    <div>
                        <h1>Current Weather</h1>
                    </div>
                    <h2>{weather.location.name}</h2>
                    <p>{weather.current.temp_f}°</p>
                    <p>{weather.current.condition.text}</p>
                    {weather.current.feelslike_f}
                    <br></br>
                    {weather.current.heatindex_f}
                    <br></br>
                    {weather.current.humidity}
                    <br></br>
                    {weather.current.wind_mph}
                    <br></br>
                <span><Link key={weather.location.name} to={`/forecast/${weather.location.name}`}>Forecast</Link></span>
                </div>
            )}
            
        </div>
    )
}