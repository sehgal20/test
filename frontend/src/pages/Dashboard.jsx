import CreateMatch from "../components/CreateMatch";
import Header from "../components/Header";
import SearchBar from "./SearchBar";

function Dashboard() {
    return (<main>
        <Header />
        <SearchBar />
        <CreateMatch />
    </main>);
}

export default Dashboard;
