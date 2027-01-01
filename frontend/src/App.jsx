import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import MatchDetails from "./pages/MatchDetails";


export default function App() {

    return (
        <Routes>
            <Route path="/" element={<Dashboard />} />

            <Route
                path="/match/:id"
                element={<MatchDetails />}
            />
        </Routes>
    );
}


