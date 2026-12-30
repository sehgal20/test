import { useState } from "react";

function CreateMatch() {

    const BASE_URL = "http://localhost:5000/api";
    const [name, setName] = useState("");

    async function handleName() {
        const response = await axios.post(`${BASE_URL}/create`, {
            team: name
        });

        return response.data.match;
    }


    return <div>
        <input type="text"
            value={name}
            onChange={(e) => setName(e.target.value)} />
        <button
            onClick={handleName}
        >Create</button>
    </div>;

}

export default CreateMatch;


