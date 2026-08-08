import { useState, useEffect } from "react";

function CharacterForm({ onSave, editingCharacter }) {
  const [name, setName] = useState("");
  const [race, setRace] = useState("");
  const [power, setPower] = useState("");

  useEffect(() => {
    if (editingCharacter) {
      setName(editingCharacter.name);
      setRace(editingCharacter.race);
      setPower(editingCharacter.power);
    }
  }, [editingCharacter]);

  function handleSubmit(e) {
    e.preventDefault();

    onSave({
      name,
      race,
      power
    });

    setName("");
    setRace("");
    setPower("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Raça"
        value={race}
        onChange={(e) => setRace(e.target.value)}
      />

      <input
        placeholder="Poder"
        value={power}
        onChange={(e) => setPower(e.target.value)}
      />

      <button>
        {editingCharacter ? "Atualizar" : "Cadastrar"}
      </button>
    </form>
  );
}

export default CharacterForm;