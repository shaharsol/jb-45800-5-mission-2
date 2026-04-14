import axios from "axios";

class GovService {
  async getCities(limit = 10) {
    const { data } = await axios.get(
      import.meta.env.VITE_GOV_API_URL,
      {
        params: {
          limit,
        },
      }
    );

    return data;
  }
}

export default new GovService();