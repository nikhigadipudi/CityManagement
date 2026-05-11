import CityList from "../CityList/city.jsx";
import "./state.css";

function StateList({
  country,
  editState,
  deleteState,
  addCity,
  deleteCity
}) {
  return (
    <div className="state-list-container">
      {country.states.length === 0 ? (
        <p>No states added yet.</p>
      ) : (
        country.states.map((state) => (
          <div className="state-card" key={state.id}>
            <h3>{state.name}</h3>

            <button onClick={() => editState(country.id, state.id)}>
              Edit
            </button>
            <button onClick={() => deleteState(country.id, state.id)}>
              Delete
            </button>
            <button onClick={() => addCity(country.id, state.id)}>
              Add City
            </button>

            <CityList
              countryId={country.id}
              state={state}
              deleteCity={deleteCity}
            />
          </div>
        ))
      )}
    </div>
  );
}

export default StateList;