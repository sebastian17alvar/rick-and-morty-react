function CharacterCard({ character, onSelect }) {

    // Color según el estado
    const getStatusColor = (status) => {

        switch (status) {

            case "Alive":
                return "#2ecc71";

            case "Dead":
                return "#e74c3c";

            default:
                return "#95a5a6";
        }

    };

    return (

        <div

            className="character-card"

            onClick={() => onSelect(character)}

        >

            <div className="image-container">

                <img

                    src={character.image}

                    alt={character.name}

                />

            </div>

            <div className="card-body">

                <h2>{character.name}</h2>

                <p>

                    <span

                        className="status-dot"

                        style={{

                            backgroundColor: getStatusColor(character.status)

                        }}

                    ></span>

                    {character.status}

                </p>

                <p>

                    <strong>Especie:</strong>

                    {" "}

                    {character.species}

                </p>

                <p>

                    <strong>Género:</strong>

                    {" "}

                    {character.gender}

                </p>

                <button>

                    Ver detalles

                </button>

            </div>

        </div>

    );

}

export default CharacterCard;