// src/services/api.js

export const getWeatherDescription = (code) => {
  const codes = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
  };
  return codes[code] || 'Unknown weather';
};

export const fetchWeather = async () => {
  try {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current_weather=true';
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch weather');
    const data = await response.json();
    
    return {
      temperature: data.current_weather.temperature,
      windSpeed: data.current_weather.windspeed,
      weatherCode: data.current_weather.weathercode,
      description: getWeatherDescription(data.current_weather.weathercode)
    };
  } catch (error) {
    console.error(error);
    throw new Error('Could not load weather data.');
  }
};

export const fetchCurrency = async () => {
  try {
    const url = 'https://open.er-api.com/v6/latest/INR';
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch currency rates');
    const data = await response.json();
    
    return {
      USD: data.rates.USD,
      EUR: data.rates.EUR,
      GBP: data.rates.GBP,
    };
  } catch (error) {
    console.error(error);
    throw new Error('Could not load currency rates.');
  }
};

export const fetchCitizen = async () => {
  try {
    const url = 'https://randomuser.me/api/';
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch citizen profile');
    const data = await response.json();
    const user = data.results[0];
    
    return {
      fullName: `${user.name.first} ${user.name.last}`,
      email: user.email,
      city: user.location.city,
      image: user.picture.large
    };
  } catch (error) {
    console.error(error);
    throw new Error('Could not load citizen profile.');
  }
};

export const fetchFact = async () => {
  try {
    const url = 'https://uselessfacts.jsph.pl/api/v2/facts/random';
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch fact');
    const data = await response.json();
    
    return data.text;
  } catch (error) {
    console.error(error);
    throw new Error('Could not load city fact.');
  }
};
