import { useState } from "react";
import "./App.css";
import CountryList from "./components/CountryList/country";

function App() {
  const [countries, setCountries] = useState([]);

  

  function addCountry() {
    const countryName = prompt("Enter country name");
    if (!countryName) return;

    const newCountry = {
      id: Date.now(),
      name: countryName,
      states: []
    };

    setCountries([...countries, newCountry]);
  }

  function editCountry(countryId) {
    const newCountryName = prompt("Enter new country name");
    if (!newCountryName) return;

    if (!confirm("Are you sure you want to update country?")) return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? { ...country, name: newCountryName }
          : country
      )
    );
  }

  function deleteCountry(countryId) {
    if (
      !confirm(
        "Deleting country will remove all states and cities. Continue?"
      )
    )
      return;

    setCountries(countries.filter((c) => c.id !== countryId));
  }

  

  function addState(countryId) {
    const stateName = prompt("Enter state name");
    if (!stateName) return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: [
                ...country.states,
                {
                  id: Date.now(),
                  name: stateName,
                  cities: []
                }
              ]
            }
          : country
      )
    );
  }

  function editState(countryId, stateId) {
    const newStateName = prompt("Enter new state name");
    if (!newStateName) return;

    if (!confirm("Are you sure you want to update state?")) return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.map((state) =>
                state.id === stateId
                  ? { ...state, name: newStateName }
                  : state
              )
            }
          : country
      )
    );
  }

  function deleteState(countryId, stateId) {
    if (!confirm("Deleting state will remove all cities. Continue?")) return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.filter(
                (state) => state.id !== stateId
              )
            }
          : country
      )
    );
  }

  

  function addCity(countryId, stateId) {
    const cityName = prompt("Enter city name");
    if (!cityName) return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.map((state) =>
                state.id === stateId
                  ? {
                      ...state,
                      cities: [
                        ...state.cities,
                        {
                          id: Date.now(),   
                          name: cityName    
                        }
                      ]
                    }
                  : state
              )
            }
          : country
      )
    );
  }

  function deleteCity(countryId, stateId, cityId) {
    if (!confirm("Are you sure you want to delete city?")) return;

    setCountries(
      countries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              states: country.states.map((state) =>
                state.id === stateId
                  ? {
                      ...state,
                      cities: state.cities.filter(
                        (city) => city.id !== cityId  
                      )
                    }
                  : state
              )
            }
          : country
      )
    );
  }

  return (
    <div className="app-container">
      <h1>Country State City Management</h1>

      <button onClick={addCountry}>Add Country</button>

      <CountryList
        countries={countries}
        editCountry={editCountry}
        deleteCountry={deleteCountry}
        addState={addState}
        editState={editState}
        deleteState={deleteState}
        addCity={addCity}
        deleteCity={deleteCity}
      />
    </div>
  );
}

export default App;