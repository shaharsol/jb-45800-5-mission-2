import axios from 'axios'
import type Weather from '../models/Weather'

export default class WeatherService {
  public async getCurrentWeather(locality: string): Promise<Weather> {
    const apiKey = '830b2dda4ff147639a061344261404'

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${locality}`

    const response = await axios.get(url)
    const data = response.data

    const weather: Weather = {
      country: data.location.country,
      city: data.location.name,
      tempC: data.current.temp_c,
      conditionText: data.current.condition.text,
      windKph: data.current.wind_kph,
      icon: data.current.condition.icon.startsWith('//')
        ? `https:${data.current.condition.icon}`
        : data.current.condition.icon,
    }

    return weather
  }
}