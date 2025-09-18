import React, { useState, useEffect } from 'react';
import { Thermometer, Cloud, AlertCircle, Settings } from 'lucide-react';
import { WeatherData } from './types/weather';
import { weatherApi } from './services/weatherApi';
import { SearchBar } from './components/SearchBar';
import { CurrentWeather } from './components/CurrentWeather';
import { ForecastCard } from './components/ForecastCard';
import { HourlyForecast } from './components/HourlyForecast';
import { LoadingSpinner } from './components/LoadingSpinner';
import { useGeolocation } from './hooks/useGeolocation';
import { getWeatherGradient } from './utils/weatherHelpers';

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<'celsius' | 'fahrenheit'>('celsius');
  const [selectedDay, setSelectedDay] = useState<number>(0);
  
  const { coords, error: geoError, loading: geoLoading, getCurrentLocation } = useGeolocation();

  useEffect(() => {
    // Load default location on app start
    handleSearch('London');
  }, []);

  useEffect(() => {
    if (coords) {
      handleLocationWeather(coords.latitude, coords.longitude);
    }
  }, [coords]);

  const handleSearch = async (location: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await weatherApi.getCurrentWeather(location);
      setWeather(data);
      setSelectedDay(0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const handleLocationWeather = async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await weatherApi.getWeatherByCoords(lat, lon);
      setWeather(data);
      setSelectedDay(0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const handleGetLocation = () => {
    if (geoLoading) return;
    getCurrentLocation();
  };

  const toggleUnit = () => {
    setUnit(prev => prev === 'celsius' ? 'fahrenheit' : 'celsius');
  };

  const gradientClass = weather 
    ? getWeatherGradient(weather.current.condition.text, weather.current.is_day === 1)
    : 'from-blue-400 via-blue-500 to-blue-600';

  const selectedHours = weather?.forecast.forecastday[selectedDay]?.hour || [];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${gradientClass} transition-all duration-1000`}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Cloud className="w-8 h-8 text-white mr-3" />
            <h1 className="text-3xl font-bold text-white">Weather App</h1>
          </div>
          
          <div className="flex items-center justify-center space-x-4 mb-6">
            <SearchBar 
              onSearch={handleSearch}
              onGetLocation={handleGetLocation}
              isLoading={loading || geoLoading}
            />
            <button
              onClick={toggleUnit}
              className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl text-white transition-all duration-200"
              title="Toggle temperature unit"
            >
              <Thermometer className="w-4 h-4" />
              <span className="text-sm font-medium">
                °{unit === 'celsius' ? 'C' : 'F'}
              </span>
            </button>
          </div>

          {geoError && (
            <div className="flex items-center justify-center space-x-2 text-yellow-200 text-sm mb-4">
              <AlertCircle className="w-4 h-4" />
              <span>Location access denied. Search for a city instead.</span>
            </div>
          )}
        </header>

        {/* Main Content */}
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="text-center py-16">
            <AlertCircle className="w-16 h-16 text-red-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Something went wrong</h2>
            <p className="text-white/80 mb-4">{error}</p>
            <button
              onClick={() => handleSearch('London')}
              className="px-6 py-2 bg-white/20 hover:bg-white/30 rounded-xl text-white transition-all duration-200"
            >
              Try Again
            </button>
          </div>
        ) : weather ? (
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Current Weather */}
            <CurrentWeather weather={weather} unit={unit} />

            {/* 5-Day Forecast */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 text-white shadow-xl">
              <h3 className="text-xl font-semibold mb-4">5-Day Forecast</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {weather.forecast.forecastday.map((forecast, index) => (
                  <ForecastCard
                    key={index}
                    forecast={forecast}
                    unit={unit}
                    onClick={() => setSelectedDay(index)}
                  />
                ))}
              </div>
            </div>

            {/* Hourly Forecast */}
            <HourlyForecast hourlyData={selectedHours} unit={unit} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default App;