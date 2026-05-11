import StateList from "../StateList/state.jsx";
import "./country.css";

function CountryList({
  countries,
  editCountry,
  deleteCountry,
  addState,
  editState,
  deleteState,
  addCity,
  deleteCity
}) {
  return (
    <div className="country-list-container">
      {countries.length === 0 ? (
        <p>No countries added yet.</p>
      ) : (
        countries.map((country) => (
          <div className="country-card" key={country.id}>
            <h2>{country.name}</h2>

            <button onClick={() => editCountry(country.id)}>Edit</button>
            <button onClick={() => deleteCountry(country.id)}>Delete</button>
            <button onClick={() => addState(country.id)}>Add State</button>

            <StateList
              country={country}
              editState={editState}
              deleteState={deleteState}
              addCity={addCity}
              deleteCity={deleteCity}
            />
          </div>
        ))
      )}
    </div>
  );
}

export default CountryList;