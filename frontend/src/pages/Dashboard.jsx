import CreateMatch from "../components/CreateMatch";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import cricketArt from "../assets/gully-cricket.jpg";
import { useState, useEffect } from "react";
import { getMatches } from "../services/matchService";
import ScoreCard from "../components/ScoreCard";

function Dashboard() {


    const [matches, setMatches] = useState([]);

    function addMatch(newMatch) {
        setMatches(prev => [...prev, newMatch]);
    }

    useEffect(() => {
        async function loadMatches() {
            const data = await getMatches();
            setMatches(data);
        }

        loadMatches();
    }, []);


    return (
        <div className="flex min-h-svh flex-col">
            <header className="relative z-10 flex items-center justify-between gap-4 bg-ink px-5 py-4
                max-[24rem]:gap-2 max-[24rem]:px-3 sm:px-[6%]">
                <Header />
                <SearchBar matches={matches} />
            </header>

            <main className="flex flex-1 flex-col">
                <section className="relative isolate flex flex-1 flex-col justify-center overflow-hidden md:pr-[51%]">
                    <div className="mx-auto w-full max-w-lg px-5 pt-8 pb-5 sm:px-8 md:mx-0 md:max-w-3xl
                        md:py-7 md:pr-0 md:pl-[6vw]">
                        <p className="flex items-center gap-3 text-xs font-extrabold tracking-[0.16em] uppercase lg:text-sm">
                            <span aria-hidden="true" className="h-4 w-7 -skew-x-22 border-x-[6px] border-flame bg-flame bg-clip-content px-[5px]" />
                            One over
                            <span aria-hidden="true" className="size-1.5 rounded-full bg-flame" />
                            Six balls
                        </p>
                        <h1 className="mt-4 -skew-x-8 font-display text-[min(22vw,7.5rem)] leading-none whitespace-nowrap uppercase md:text-[clamp(4.5rem,8vw,9rem)]">
                            Game <span className="relative inline-block text-orange">
                                on.
                                <svg aria-hidden="true" viewBox="0 0 200 22" className="absolute top-[97%] -left-[8%] w-[116%] fill-orange">
                                    <path d="M0 16Q62 -1 198 4l-24 2 25 2-58 1 20 2Q62 10 9 21l12-5z" />
                                </svg>
                            </span>
                        </h1>
                        <p className="my-5 leading-relaxed font-medium text-balance text-ink/80 lg:text-lg">
                            Enter your team name to start a new match.
                        </p>
                        <CreateMatch onCreated={addMatch} />
                    </div>
                    <img src={cricketArt} alt="" className="cricket-art" />
                </section>

                <section aria-label="Scoreboard" className="border-t-2 border-ink px-5 pt-6 pb-7 has-[>div:empty]:hidden sm:px-[6%]">
                    <div className="mb-4 flex items-center gap-3">
                        <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 -skew-x-8 fill-orange">
                            <path d="M3 6h4v24H3zm8 0h4v24h-4zm8 0h4v24h-4zM3 1h9v3H3zm11 0h9v3h-9z" />
                            <circle cx="24" cy="23" r="6" stroke="var(--color-paper)" strokeWidth="2" />
                        </svg>
                        <h2 className="-skew-x-8 font-display text-3xl tracking-wide uppercase">Scoreboard</h2>
                        <span aria-hidden="true" className="ml-2 h-px flex-1 bg-ink/20" />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-7">
                        {matches.map(match => (
                            <ScoreCard key={match.id} match={match} />
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Dashboard;
