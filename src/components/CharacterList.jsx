import CharacterCard from "./CharacterCard";

function CharacterList({ characters, onEdit }) {
  return (
    <div className="list">
      {characters.map((character, index) => (
        <CharacterCard
          key={index}
          character={character}
          onEdit={() => onEdit(index)}
        />
      ))}
    </div>
  );
}

export default CharacterList;