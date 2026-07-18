function CharacterDetail({ character, onClose }) {

    if (!character) return null;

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

            className="modal-overlay"

            onClick={onClose}

        >

            <div

                className="modal-content"

                onClick={(e) => e.stopPropagation()}

            >

                <button

                    className="close-btn"

                    onClick={onClose}

                >

                    ✖

                </button>

                <img

                    src={character.image}

                    alt={character.name}

                    className="modal-image"

                />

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

                <hr />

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

                <p>

                    <strong>Origen:</strong>

                    {" "}

                    {character.origin.name}

                </p>

                <p>

                    <strong>Ubicación actual:</strong>

                    {" "}

                    {character.location.name}

                </p>

                <p>

                    <strong>Número de episodios:</strong>

                    {" "}

                    {character.episode.length}

                </p>

                <p>

                    <strong>Tipo:</strong>

                    {" "}

                    {character.type || "No especificado"}

                </p>

            </div>

        </div>

    );

}

export default CharacterDetail;