const BASE_URL = "https://recensa.ru/api/equipments/";
export const API = {
  getProducts: async () => {
    try {
      const response = await fetch(`${BASE_URL}`);
      const data = await response.json();
      return data;
    } catch (err) {
      console.error(err);
    }
  },
};