import './WeatherCard.css'
import type Weather from '../../models/Weather'

interface WeatherCardProps {
  weather: Weather
}

export default function WeatherCard(props: WeatherCardProps) {
  const { weather } = props

  return (
    <div className='WeatherCard'>
      <h2>Current Weather</h2>
      <div><strong>Country:</strong> {weather.country}</div>
      <div><strong>City:</strong> {weather.city}</div>
      <div><strong>Temperature:</strong> {weather.tempC} °C</div>
      <div><strong>Condition:</strong> {weather.conditionText}</div>
      <div><strong>Wind:</strong> {weather.windKph} kph</div>
      <div className='WeatherCard-icon'>
        <img src={weather.icon} alt={weather.conditionText} />
      </div>
    </div>
  )
}