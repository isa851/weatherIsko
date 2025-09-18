import React from 'react';
import { HourlyWeather } from '../types/weather';

interface HourlyForecastProps {
  hourlyData: HourlyWeather[];
  unit: 'celsius' | 'fahrenheit';
}

export const HourlyForecast: React.FC<HourlyForecastProps> = ({ hourlyData, unit }) => {
  const next24Hours = hourlyData.slice(0, 24);

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 text-white shadow-xl">
      <h3 className="text-xl font-semibold mb-4">24-Hour Forecast</h3>
      <div className="flex space-x-4 overflow-x-auto pb-4">
        {next24Hours.map((hour, index) => {
          const temp = unit === 'celsius' ? hour.temp_c : hour.temp_f;
          const time = new Date(hour.time).toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            hour12: true 
          });
          const isCurrentHour = index === 0;

          return (
            <div 
              key={index}
              className={`flex-shrink-0 text-center p-3 rounded-xl min-w-[80px] ${
                isCurrentHour ? 'bg-white/20' : 'bg-white/5'
              }`}
            >
              <div className="text-sm font-medium mb-2">
                {isCurrentHour ? 'Now' : time}
              </div>
              <img 
                src={hour.condition.icon} 
                alt={hour.condition.text}
                className="w-8 h-8 mx-auto mb-2"
              />
              <div className="font-semibold">{Math.round(temp)}°</div>
              <div className="text-xs text-white/60 mt-1">
                {hour.chance_of_rain}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};