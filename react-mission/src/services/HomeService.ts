import axios from "axios";
import type City from "../components/models/Cities";
import type CityWeather from "../components/models/CityWeather";
import .meta.env.VITE_WEATHER_APIKEY;

class   HomeService {
    async getCities(): Promise<City[]> {
       
    const { data } = await axios<City[]>( "https://data.gov.il/api/3/action/datastore_search?resource_id=8f714b6f-c35c-4b40-a0e7-547b675eee0e")
        return data.filter(c => c.PIBA_bureau_name===c.city_name_he)
    }

    async getCityWeather(name: string): Promise<CityWeather> {
        const { data } = await axios<CityWeather>(`https://api.weatherapi.com/v1/current.json?key=${import.meta.env.VITE_WEATHER_APIKEY}&q=${name}`)
        return data;
    }
}

const homeService = new HomeService();
export default homeService;