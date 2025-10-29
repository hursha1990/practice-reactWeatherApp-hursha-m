import { useEffect, useRef, useState } from 'react';
import { weatherData } from './weatherData';

const CityForecast = ({ selectedCity }) => {
  const [forecast, setForecast] = useState(null);
  const detailsRef = useRef(null);

  

  useEffect(() => {
    // Simulate fetching weather data for the selected city
    if (selectedCity && weatherData[selectedCity]) {
      setForecast(weatherData[selectedCity]);
    }
  }, [selectedCity]);

  const handleScrollToDetails = () => {
    if (detailsRef.current) {
      detailsRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Fallback for invalid city selection
  if (!forecast) {
    return <p>Invalid city selected or no data available.</p>;
  }

  return (
    <div className="city-forecast">
      <h2>Weather in {selectedCity}</h2>
      <p>{forecast.summary}</p>
      <button onClick={handleScrollToDetails}>View Details</button>

      <div ref={detailsRef} className="details-section">
        <h3>Weather Details</h3>
        <p>{forecast.details}</p>
      </div>

      <button onClick={() => window.location.reload()}>Back to City List</button>
    </div>
  );
};

export default CityForecast;
