import React from 'react';
import { ForecastDay } from '../types/weather';

interface ForecastCardProps {
  forecast: ForecastDay;
  unit: 'celsius' | 'fahrenheit';
  onClick: () => void;
}

export const ForecastCard: React.FC<ForecastCardProps> = ({ forecast, unit, onClick }) => {
  const maxTemp = unit === 'celsius' ? forecast.day.maxtemp_c : forecast.day.maxtemp_f;
  const minTemp = unit === 'celsius' ? forecast.day.mintemp_c : forecast.day.mintemp_f;
  
  const date = new Date(forecast.date);
  const isToday = date.toDateString() === new Date().toDateString();
  const dayName = isToday ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' });

  return (
    <div 
      onClick={onClick}
      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-white cursor-pointer hover:bg-white/20 transition-all duration-200 transform hover:scale-105"
    >
      <div className="text-center">
        <div className="font-medium mb-2">{dayName}</div>
        <div className="text-sm text-white/70 mb-3">
          {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </div>
        <img 
          src={forecast.day.condition.icon} 
          alt={forecast.day.condition.text}
          className="w-12 h-12 mx-auto mb-3"
        />
        <div className="text-sm text-white/90 mb-3 min-h-[2.5rem] flex items-center justify-center">
          {forecast.day.condition.text}
        </div>
        <div className="flex justify-between items-center">
          <span className="font-semibold">{Math.round(maxTemp)}°</span>
          <span className="text-white/60">{Math.round(minTemp)}°</span>
        </div>
        <div className="flex justify-center items-center mt-2 text-xs text-white/60">
          <span>{forecast.day.daily_chance_of_rain}% rain</span>
        </div>
      </div>
    </div>
  );
};