import React from 'react';
import { Thermometer, Eye, Wind, Droplets, Sun, Gauge } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface CurrentWeatherProps {
  weather: WeatherData;
  unit: 'celsius' | 'fahrenheit';
}

export const CurrentWeather: React.FC<CurrentWeatherProps> = ({ weather, unit }) => {
  const temp = unit === 'celsius' ? weather.current.temp_c : weather.current.temp_f;
  const feelsLike = unit === 'celsius' ? weather.current.feelslike_c : weather.current.feelslike_f;
  const windSpeed = unit === 'celsius' ? weather.current.wind_kph : weather.current.wind_mph;
  const visibility = unit === 'celsius' ? weather.current.vis_km : weather.current.vis_miles;
  const pressure = unit === 'celsius' ? weather.current.pressure_mb : weather.current.pressure_in;

  const weatherDetails = [
    { icon: Thermometer, label: 'Feels like', value: `${Math.round(feelsLike)}°${unit === 'celsius' ? 'C' : 'F'}` },
    { icon: Droplets, label: 'Humidity', value: `${weather.current.humidity}%` },
    { icon: Wind, label: 'Wind', value: `${Math.round(windSpeed)} ${unit === 'celsius' ? 'km/h' : 'mph'}` },
    { icon: Eye, label: 'Visibility', value: `${visibility} ${unit === 'celsius' ? 'km' : 'mi'}` },
    { icon: Gauge, label: 'Pressure', value: `${pressure} ${unit === 'celsius' ? 'mb' : 'in'}` },
    { icon: Sun, label: 'UV Index', value: weather.current.uv.toString() },
  ];

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-white shadow-xl">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold mb-2">
          {weather.location.name}, {weather.location.country}
        </h2>
        <p className="text-white/80">{new Date().toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}</p>
      </div>

      <div className="flex items-center justify-center mb-8">
        <div className="text-center">
          <img 
            src={weather.current.condition.icon} 
            alt={weather.current.condition.text}
            className="w-24 h-24 mx-auto mb-4"
          />
          <div className="text-6xl font-light mb-2">{Math.round(temp)}°</div>
          <div className="text-xl text-white/90 mb-2">{weather.current.condition.text}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {weatherDetails.map((detail, index) => (
          <div key={index} className="bg-white/10 rounded-xl p-4 text-center">
            <detail.icon className="w-6 h-6 mx-auto mb-2 text-white/80" />
            <div className="text-sm text-white/70 mb-1">{detail.label}</div>
            <div className="font-semibold">{detail.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};