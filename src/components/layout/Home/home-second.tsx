// // this is not in use
// // here i tried to fix the select more



// import { useEffect, useState } from 'react'
// import './Home.css'
// import mainService from '../../../services/mainService'
// import type { WeatherResponse } from '../../../models/Weather'

// type City = {
//   city_name_he: string
//   city_name_en: string
// }

// type ApiCity = {
//   city_name_he?: string
//   city_name_en?: string
//   country?: string
// }

// type HistoryItem = {
//   id: string
//   city: string
//   country: string
//   date: string
// }

// export default function Body() {
//   const [cities, setCities] = useState<City[]>([])
//   const [selectedCity, setSelectedCity] = useState<string>(
//     localStorage.getItem('selectedCity') || ''
//   )

//   const [weather, setWeather] = useState<WeatherResponse | null>(null)
//   const [loading, setLoading] = useState(false)

//   const isValidEnglishName = (name?: string) => {
//     if (!name) return false

//     const clean = name.trim()

//     return (
//       clean.length > 1 &&
//       clean !== '-' &&
//       clean.toLowerCase() !== 'n/a'
//     )
//   }

//   const isIsraelCity = (item: ApiCity) => {
//     if (item.country) {
//       return item.country.toLowerCase() === 'israel'
//     }

//     return true
//   }

//   useEffect(() => {
//     async function fetchCities() {
//       try {
//         const res = await fetch(
//           'https://data.gov.il/api/3/action/datastore_search?resource_id=8f714b6f-c35c-4b40-a0e7-547b675eee0e&limit=1307'
//         )

//         const data = await res.json()
//         const records = data.result?.records || []

//         const unique = new Map<string, City>()

//         records.forEach((item: ApiCity) => {
//           if (
//             isIsraelCity(item) &&
//             item.city_name_he &&
//             isValidEnglishName(item.city_name_en)
//           ) {
//             unique.set(item.city_name_en!, {
//               city_name_he: item.city_name_he!,
//               city_name_en: item.city_name_en!.trim(),
//             })
//           }
//         })

//         const cleanCities = Array.from(unique.values()).sort((a, b) =>
//           a.city_name_he.localeCompare(b.city_name_he, 'he')
//         )

//         setCities(cleanCities)
//       } catch (e) {
//         console.error('Error fetching cities:', e)
//       }
//     }

//     fetchCities()
//   }, [])

//   function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
//     const city = event.target.value

//     setSelectedCity(city)
//     localStorage.setItem('selectedCity', city)
//   }

//   useEffect(() => {
//     if (!selectedCity) return

//     const fetchWeather = async () => {
//       try {
//         setLoading(true)

//         const data = await mainService.getWeather(selectedCity)
//         setWeather(data)
//       } catch (e) {
//         console.error('Weather error:', e)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchWeather()
//   }, [selectedCity])

//   useEffect(() => {
//     if (!weather) return

//     const newItem: HistoryItem = {
//       id: crypto.randomUUID(),
//       city: weather.location.name,
//       country: weather.location.country,
//       date: new Date().toLocaleString(),
//     }

//     const oldHistory: HistoryItem[] = JSON.parse(
//       localStorage.getItem('searchHistory') || '[]'
//     )

//     const updatedHistory = [newItem, ...oldHistory]

//     localStorage.setItem('searchHistory', JSON.stringify(updatedHistory))
//   }, [weather])

//   return (
//     <div className="Body">
//       <h1>The Weather 🇮🇱</h1>

//       <div className="up">
//         <div className="select-row">
//           <h3>Location</h3>

//           <select value={selectedCity} onChange={handleChange}>
//             <option value="">-- select city in Israel --</option>

//             {cities.map(city => (
//               <option key={city.city_name_en} value={city.city_name_en}>
//                 {city.city_name_he}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {loading && <p>Loading...</p>}

//       {!loading && weather && (
//         <div className="down">
//           <div className="weather-card">
//             <h1>🌤️ TODAY</h1>

//             <h2>
//               🌍 {weather.location.country} - {weather.location.name}
//             </h2>

//             <p>
//               🌡️ Temperature: <b>{weather.current.temp_c}°C</b>
//             </p>
//             <p>
//               🤔 Feels like: <b>{weather.current.feelslike_c}°C</b>
//             </p>
//             <p>
//               ☁️ Condition: <b>{weather.current.condition.text}</b>
//             </p>
//             <p>
//               🌬️ Wind: <b>{weather.current.wind_kph} km/h</b>
//             </p>
//             <p>
//               💧 Humidity: <b>{weather.current.humidity}%</b>
//             </p>
//             <p>
//               🔆 UV Index: <b>{weather.current.uv}</b>
//             </p>

//             <img
//               src={`https:${weather.current.condition.icon}`}
//               alt={weather.current.condition.text}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }