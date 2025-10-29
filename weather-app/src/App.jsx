// App.jsx
import { useState } from "react";
import CityList from "./components/CityList";
import CityForecast from "./components/CityForecast";

const App = () => {
  const [selectedCity, setSelectedCity] = useState(null);

  return (
    <div className="app">
      <h1>Weather App</h1>
      <CityList setSelectedCity={setSelectedCity} />
      {selectedCity && <CityForecast selectedCity={selectedCity} />}
    </div>
  );
};

export default App;
