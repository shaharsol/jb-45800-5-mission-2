import axios from 'axios'
import type City from '../models/City'

export default class CitiesService {
  public async getAllCities(): Promise<City[]> {
    const url =
      'https://data.gov.il/api/3/action/datastore_search?resource_id=8f714b6f-c35c-4b40-a0e7-547b675eee0e'

    const response = await axios.get(url)
    return response.data.result.records
  }
}