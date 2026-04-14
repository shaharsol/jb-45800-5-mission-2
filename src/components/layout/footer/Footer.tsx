import './Footer.css'

export default function Footer() {
  return (
    <div className='Footer'>
      <p>current server: {import.meta.env.VITE_WEATHER_API_URL}</p>
    </div>
  )
}
