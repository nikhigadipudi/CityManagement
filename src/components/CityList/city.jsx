import "./city.css";

function CityList({ countryId, state, deleteCity }) {
  return (
    <div className="city-list-container">
      {state.cities.length === 0 ? (
        <p>No cities added yet.</p>
      ) : (
        state.cities.map((city) => (
          <div className="city-card" key={city.id}>
            <h4>{city.name}</h4>

            <button
              onClick={() =>
                deleteCity(countryId, state.id, city.id)
              }
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default CityList;