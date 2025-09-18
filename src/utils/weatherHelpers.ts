export const getWeatherGradient = (condition: string, isDay: boolean) => {
  const conditionLower = condition.toLowerCase();
  
  if (conditionLower.includes('sunny') || conditionLower.includes('clear')) {
    return isDay 
      ? 'from-blue-400 via-blue-500 to-blue-600' 
      : 'from-indigo-900 via-purple-900 to-indigo-800';
  }
  
  if (conditionLower.includes('cloud')) {
    return isDay 
      ? 'from-gray-400 via-gray-500 to-gray-600' 
      : 'from-gray-800 via-gray-900 to-black';
  }
  
  if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
    return isDay 
      ? 'from-blue-600 via-blue-700 to-gray-700' 
      : 'from-gray-900 via-blue-900 to-black';
  }
  
  if (conditionLower.includes('snow')) {
    return isDay 
      ? 'from-blue-200 via-blue-300 to-gray-400' 
      : 'from-blue-900 via-indigo-900 to-gray-900';
  }
  
  if (conditionLower.includes('thunder') || conditionLower.includes('storm')) {
    return 'from-gray-800 via-gray-900 to-black';
  }
  
  if (conditionLower.includes('fog') || conditionLower.includes('mist')) {
    return isDay 
      ? 'from-gray-300 via-gray-400 to-gray-500' 
      : 'from-gray-700 via-gray-800 to-gray-900';
  }
  
  // Default gradient
  return isDay 
    ? 'from-blue-400 via-blue-500 to-blue-600' 
    : 'from-indigo-900 via-purple-900 to-indigo-800';
};

export const formatDateTime = (dateStr: string) => {
  const date = new Date(dateStr);
  return {
    date: date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }),
    time: date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    })
  };
};