import axios from "axios";

class WeatherService {
  async getWeather(city: string) {
    const { data } = await axios.get(
      `${import.meta.env.VITE_WEATHER_API_URL}/forecast.json`,
      {
        params: {
          key: import.meta.env.VITE_WEATHER_API_KEY,
          q: city,
        },
      }
    );

    return data;
  }
}

export default new WeatherService();