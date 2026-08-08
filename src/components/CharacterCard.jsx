function CharacterCard({ character, onEdit }) {
  return (
    <div className="card">
      <h2>{character.name}</h2>

      <p>
        <strong>Raça:</strong> {character.race}
      </p>

      <p>
        <strong>Poder:</strong> {character.power}
      </p>

      <button onClick={onEdit}>
        Editar
      </button>
    </div>
  );
}

export default CharacterCard;