import CharacterCard from "./CharacterCard";

function CharacterList({ characters, onSelect }) {

    return (

        <div className="characters-grid">

            {

                characters.map((character) => (

                    <CharacterCard

                        key={character.id}

                        character={character}

                        onSelect={onSelect}

                    />

                ))

            }

        </div>

    );

}

export default CharacterList;