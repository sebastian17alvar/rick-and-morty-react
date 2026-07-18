import { useEffect, useState } from "react";

import CharacterList from "./components/CharacterList";
import SearchBar from "./components/SearchBar";
import StatusFilter from "./components/StatusFilter";
import CharacterDetail from "./components/CharacterDetail";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";

import "./App.css";

function App() {

  // Lista de personajes
  const [characters, setCharacters] = useState([]);

  // Personaje seleccionado
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  // Buscador
  const [search, setSearch] = useState("");

  // Estado Alive, Dead...
  const [status, setStatus] = useState("");

  // Loading
  const [loading, setLoading] = useState(true);

  // Error
  const [error, setError] = useState("");

  useEffect(() => {

    setLoading(true);

    fetch(
      `https://rickandmortyapi.com/api/character/?name=${search}&status=${status}`
    )

      .then((response) => {

        if (!response.ok) {

          throw new Error("No se encontraron personajes.");

        }

        return response.json();

      })

      .then((data) => {

        setCharacters(data.results);

        setError("");

      })

      .catch((err) => {

        setCharacters([]);

        setError(err.message);

      })

      .finally(() => {

        setLoading(false);

      });

  }, [search, status]);

  return (

    <div className="container">

      <header>
<header>

    <h1>👽 Rick & Morty Explorer</h1>

    <p>

        Explora los personajes del universo Rick & Morty utilizando React,
        Hooks y una API REST.

    </p>

</header>

      </header>

      <div className="filters">

        <SearchBar

          search={search}

          setSearch={setSearch}

        />

        <StatusFilter

          status={status}

          setStatus={setStatus}

        />
{!loading && !error && (

    <h3
        style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#7fff00"
        }}
    >
        Personajes encontrados: {characters.length}
    </h3>

)}
      </div>

      {loading && <Loading />}

      {error && <ErrorMessage message={error} />}

      {!loading && !error && (

        <CharacterList

          characters={characters}

          onSelect={setSelectedCharacter}

        />

      )}

      <CharacterDetail

        character={selectedCharacter}

        onClose={() => setSelectedCharacter(null)}

      />

    </div>

  );

}

export default App;