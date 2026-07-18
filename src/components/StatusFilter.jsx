function StatusFilter({ status, setStatus }) {

    return (

        <select

            value={status}

            onChange={(e) => setStatus(e.target.value)}

        >

            <option value="">Todos los estados</option>

            <option value="alive">🟢 Alive</option>

            <option value="dead">🔴 Dead</option>

            <option value="unknown">⚪ Unknown</option>

        </select>

    );

}

export default StatusFilter;