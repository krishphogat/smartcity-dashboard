import { useState, useEffect } from 'react';
import DataCard from './DataCard';
import Chatbot from './Chatbot';
import { fetchWeather, fetchCurrency, fetchCitizen, fetchFact } from '../services/api';

export default function Dashboard() {
  const [weatherState, setWeatherState] = useState({ data: null, loading: true, error: null });
  const [currencyState, setCurrencyState] = useState({ data: null, loading: true, error: null });
  const [citizenState, setCitizenState] = useState({ data: null, loading: true, error: null });
  const [factState, setFactState] = useState({ data: null, loading: true, error: null });

  const loadWeather = async () => {
    setWeatherState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await fetchWeather();
      setWeatherState({ data, loading: false, error: null });
    } catch (error) {
      setWeatherState({ data: null, loading: false, error: error.message });
    }
  };

  const loadCurrency = async () => {
    setCurrencyState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await fetchCurrency();
      setCurrencyState({ data, loading: false, error: null });
    } catch (error) {
      setCurrencyState({ data: null, loading: false, error: error.message });
    }
  };

  const loadCitizen = async () => {
    setCitizenState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await fetchCitizen();
      setCitizenState({ data, loading: false, error: null });
    } catch (error) {
      setCitizenState({ data: null, loading: false, error: error.message });
    }
  };

  const loadFact = async () => {
    setFactState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await fetchFact();
      setFactState({ data, loading: false, error: null });
    } catch (error) {
      setFactState({ data: null, loading: false, error: error.message });
    }
  };

  useEffect(() => {
    loadWeather();
    loadCurrency();
    loadCitizen();
    loadFact();
  }, []);

  return (
    <div className="container">
      <div className="dashboard-grid">
        <DataCard title="Current Weather" onRefresh={loadWeather} loading={weatherState.loading} error={weatherState.error}>
          {weatherState.data && (
            <div>
              <div className="weather-val">{weatherState.data.temperature}°C</div>
              <p>Conditions: {weatherState.data.description}</p>
              <p>Wind Speed: {weatherState.data.windSpeed} km/h</p>
            </div>
          )}
        </DataCard>

        <DataCard title="Exchange Rates (Base INR)" onRefresh={loadCurrency} loading={currencyState.loading} error={currencyState.error}>
          {currencyState.data && (
            <div>
              <p><strong>1 INR</strong> equals:</p>
              <ul>
                <li>{currencyState.data.USD.toFixed(4)} USD</li>
                <li>{currencyState.data.EUR.toFixed(4)} EUR</li>
                <li>{currencyState.data.GBP.toFixed(4)} GBP</li>
              </ul>
            </div>
          )}
        </DataCard>

        <DataCard title="Random Citizen" onRefresh={loadCitizen} loading={citizenState.loading} error={citizenState.error}>
          {citizenState.data && (
            <div>
              <img src={citizenState.data.image} alt="Profile" className="profile-img" />
              <p><strong>Name:</strong> {citizenState.data.fullName}</p>
              <p><strong>Email:</strong> {citizenState.data.email}</p>
              <p><strong>City:</strong> {citizenState.data.city}</p>
            </div>
          )}
        </DataCard>

        <DataCard title="City Fact of the Day" onRefresh={loadFact} loading={factState.loading} error={factState.error}>
          {factState.data && (
            <p className="fact-text">"{factState.data}"</p>
          )}
        </DataCard>
      </div>

      <Chatbot 
        dashboardData={{
          weather: weatherState.data,
          currency: currencyState.data,
          citizen: citizenState.data,
          fact: factState.data
        }}
      />
    </div>
  );
}
