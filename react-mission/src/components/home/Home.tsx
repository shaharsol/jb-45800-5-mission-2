import { use, useEffect, useState } from 'react'
import homeService from '../../services/HomeService'
import type City from '../models/Cities'
import './Home.css'
import type CityWeather from '../models/CityWeather'

export default function Home() {
    const [cities, setCities] = useState<City[]>([])
    const [cityName, setCityName] = useState<string>("")
const [cityWeather, setCityWeather] = useState<CityWeather|null>(null)

    function displaySelection(event: React.ChangeEvent<HTMLSelectElement>) {
        localStorage.setItem("HistoryCityWeather", `${new Date().toLocaleString()} : ${event.currentTarget.value}`)
        setCityName(event.currentTarget.value)
    }

    useEffect(() => {
        homeService.getCities()
            .then(setCities)
            .catch(alert)
    }, [cities])

    useEffect(() => { 
        homeService.getCityWeather(cityName)
            .then(setCityWeather)
            .catch(alert)   
    }, [cityName])


    return (
        <div className="Home">
            <select onChange={displaySelection}>
                <option value="" disabled>Select a city</option>
                {cities.map((city: City) => (
                    <option key={city.PIBA_bureau_name} value={city.city_name_en}>
                        {city.city_name_he}
                    </option>
                ))}
            </select>
            <br />
            {cityName && 
                <div className="CityWeather">
                    <p><strong>City: </strong> {cityName}</p>
                    <p><strong>Country: </strong> {cityWeather?.location.country}</p>
                    <p><strong>Temperature: </strong> {cityWeather?.current.temp_c}°C / {cityWeather?.current.temp_f}°F</p> 
                    <p><strong>Condition: </strong> {cityWeather?.condition.text} 
                    <img src={cityWeather?.condition.icon} alt={cityWeather?.condition.text} />
                    </p>
                </div>
            }
        </div>
    )
}