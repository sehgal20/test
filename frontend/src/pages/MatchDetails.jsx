import { useParams } from "react-router-dom";

function MatchDetails() {
    const { id } = useParams();

    return (
        <div>
            <h1>Match Details</h1>
            <p>{id}</p>
        </div>
    );
}

export default MatchDetails;