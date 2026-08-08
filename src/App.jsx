import { useState } from "react";
import CharacterForm from "./components/CharacterForm";
import CharacterList from "./components/CharacterList";
import "./App.css";

function App() {
  const [characters, setCharacters] = useState([]);
  const [editing, setEditing] = useState(null);

  function saveCharacter(character) {
    if (editing !== null) {
      const updated = characters.map((c, index) =>
        index === editing ? character : c
      );

      setCharacters(updated);
      setEditing(null);
    } else {
      setCharacters([...characters, character]);
    }
  }

  function editCharacter(index) {
    setEditing(index);
  }

  return (
    <div className="container">
      <h1>Cadastro de Personagens</h1>

      <CharacterForm
        onSave={saveCharacter}
        editingCharacter={editing !== null ? characters[editing] : null}
      />

      <CharacterList
        characters={characters}
        onEdit={editCharacter}
      />
    </div>
  );
}

export default App;