export default interface CityWeather {
    location: {
        name: string;
        country: string;
    }
    current: {
        temp_c: number;
        temp_f: number;
    }

    condition: {
        text: string;
        icon: string;
    }
}