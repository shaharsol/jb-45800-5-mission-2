import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import './Home.css'
import type City from '../../models/City'
import type Weather from '../../models/Weather'
import WeatherCard from '../../weather-card/WeatherCard'
import CitiesService from '../../services/CitiesService'
import WeatherService from '../../services/WeatherService'
import { addSearch } from '../../redux/history-slice'

export default function Home() {
  const [cities, setCities] = useState<City[]>([])
  const [selectedCity, setSelectedCity] = useState<string>('')
  const [weather, setWeather] = useState<Weather | null>(null)
  const [loadingCities, setLoadingCities] = useState<boolean>(false)
  const [loadingWeather, setLoadingWeather] = useState<boolean>(false)

  const dispatch = useDispatch()

  const citiesService = new CitiesService()
  const weatherService = new WeatherService()

  useEffect(() => {
    ; (async () => {
      try {
        setLoadingCities(true)
        const cities = await citiesService.getAllCities()
        setCities(cities)
      } catch (e) {
        alert(e)
        console.log(e)
      } finally {
        setLoadingCities(false)
      }
    })()
  }, [])

  async function handleCityChange(cityNameEn: string) {
    try {
      setSelectedCity(cityNameEn)

      if (!cityNameEn) {
        setWeather(null)
        return
      }

      setLoadingWeather(true)

      const weatherData = await weatherService.getCurrentWeather(cityNameEn)
      setWeather(weatherData)

      dispatch(
        addSearch({
          id: Date.now(),
          searchedAt: new Date().toLocaleString(),
          city: weatherData.city,
          country: weatherData.country,
        })
      )
    } catch (e) {
      alert(e)
      console.log(e)
    } finally {
      setLoadingWeather(false)
    }
  }

  return (
    <div className='Home'>
      <h1>Weather By Locality In Israel</h1>

      {loadingCities && <p>Loading cities...</p>}

      {!loadingCities && (
        <select value={selectedCity} onChange={e => handleCityChange(e.target.value)}>
          <option value=''>Select locality</option>

          {cities.map((city, index) => (
            <option key={index} value={city.city_name_en}>
              {city.city_name_en}
            </option>
          ))}
        </select>
      )}

      {loadingWeather && <p>Loading weather...</p>}

      {!loadingWeather && weather && <WeatherCard weather={weather} />}
    </div>
  )
}