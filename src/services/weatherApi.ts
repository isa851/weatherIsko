const API_KEY = 'e69bec66704d49f39fe113713251809';
const BASE_URL = 'https://api.weatherapi.com/v1';

export const weatherApi = {
  async getCurrentWeather(location: string) {
    const response = await fetch(
      `${BASE_URL}/forecast.json?key=${API_KEY}&q=${location}&days=5&aqi=no&alerts=no`
    );
    
    if (!response.ok) {
      throw new Error('Weather data not found');
    }
    
    return response.json();
  },

  async searchLocations(query: string) {
    const response = await fetch(
      `${BASE_URL}/search.json?key=${API_KEY}&q=${query}`
    );
    
    if (!response.ok) {
      throw new Error('Location search failed');
    }
    
    return response.json();
  },

  async getWeatherByCoords(lat: number, lon: number) {
    const response = await fetch(
      `${BASE_URL}/forecast.json?key=${API_KEY}&q=${lat},${lon}&days=5&aqi=no&alerts=no`
    );
    
    if (!response.ok) {
      throw new Error('Weather data not found');
    }
    
    return response.json();
  }
};