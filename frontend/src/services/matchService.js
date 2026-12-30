import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

export async function getMatches() {
    const response = await axios.get(`${BASE_URL}/matches`);
    return response.data.matches;
}

export async function create(name, setMatch) {
    const response = await axios.post(`${BASE_URL}/create`, {
        team: name
    });
    setMatch(response.data.match);
}