const CityList = ({ setSelectedCity }) => {
  const cities = ["NewYork", "London", "Tokyo"];

  return (
    <div className="city-list">
      <h2>Select a City</h2>
      <ul>
        {cities.map((city) => (
          <li key={city} onClick={() => setSelectedCity(city)}>
            {city}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CityList;
