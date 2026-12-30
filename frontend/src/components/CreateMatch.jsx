import { useState } from "react";
import axios from "axios";


function CreateMatch() {

    const BASE_URL = "http://localhost:5000/api";
    const [name, setName] = useState("");
    const [match, setMatch] = useState(null)

    async function handleName() {
        const response = await axios.post(`${BASE_URL}/create`, {
            team: name
        });

        setMatch(response.data.match);

    }

    return (
        <div className="max-w-md wide:max-w-[min(35vw,36rem)]">
            <label htmlFor="team-name" className="block text-sm font-bold">
                Team name
            </label>
            <div className="relative mt-2">
                <svg
                    aria-hidden="true" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"
                    className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-500"
                >
                    <path d="M12 2 3.5 5v6.5Q4 18 12 22q8-4 8.5-10.5V5z" />
                    <path fill="currentColor" stroke="none" d="m12 6.5 1.4 2.9 3.1.5-2.2 2.2.5 3.1-2.8-1.5-2.8 1.5.5-3.1-2.2-2.2 3.1-.5z" />
                </svg>
                <input
                    type="text"
                    id="team-name"
                    placeholder="e.g. Gully Strikers"
                    className="h-14 w-full rounded-lg border border-ink/30 bg-white/85 pr-4 pl-12 font-medium
                        placeholder:text-slate-500 focus:border-orange focus:ring-3 focus:ring-orange/20 focus:outline-none"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>
            <button
                className="mt-4 flex h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-lg bg-flame
                    font-display text-xl tracking-wider uppercase shadow-[0_4px_0_var(--color-ink)]
                    transition-colors hover:bg-[#ff763d] focus-visible:outline-3 focus-visible:outline-offset-6
                    active:translate-y-1 active:shadow-none"
                onClick={handleName}
            >
                Create match
                <svg
                    aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                >
                    <path d="M3 12h18m-7-7 7 7-7 7" />
                </svg>
            </button>
            {match && (
                <div className="mt-8 rounded-xl bg-ink p-5 text-paper">
                    <h2 className="font-display text-2xl tracking-wide wrap-anywhere uppercase">{match.team}</h2>
                    <div className="mt-4 grid grid-cols-3 divide-x divide-white/20 border-t border-white/20 pt-4 text-center text-sm">
                        <p>Runs <strong className="block text-2xl text-flame">{match.runs}</strong></p>
                        <p>Wickets <strong className="block text-2xl">{match.wickets}</strong></p>
                        <p>Balls <strong className="block text-2xl">{match.balls}</strong></p>
                    </div>
                </div>
            )}
        </div>
    );

}

export default CreateMatch;


