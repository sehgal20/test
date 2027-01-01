import { useState } from "react";

function SearchBar({ matches }) {

    // console.log(matches);
    // console.log(typeof(matches));

    const [search, setSearch] = useState("");

    const query = search.trim().toLowerCase();

    const filteredMatches = query
        ? matches.filter((match) =>
            String(match?.team ?? "").toLowerCase().includes(query)
        )
        : [];


    return (
        <div className="relative w-full max-w-80">
            <svg
                aria-hidden="true" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-300 sm:left-4 sm:size-5"
            >
                <circle cx="10.5" cy="10.5" r="7" />
                <path d="m16 16 5 5" />
            </svg>
            <input
                type="text"
                aria-label="Search matches"
                placeholder="Search matches"
                className="h-10 w-full rounded-full border border-white/20 bg-white/7 pr-3 pl-9 text-sm text-white
                    placeholder:text-slate-300 focus:border-flame focus:ring-2 focus:ring-flame/40 focus:outline-none
                    sm:h-11 sm:pl-12 sm:text-base"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <p className="absolute top-full mt-2 w-full truncate rounded-lg bg-white px-4 py-3 text-sm shadow-lg empty:hidden">
                {search}
            </p>

            {query.length > 0 && (
                <ul className="absolute top-full z-20 mt-2 w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-sm text-ink shadow-lg">
                    {filteredMatches.length > 0 ? (
                        filteredMatches.map((match, index) => (
                            <li
                                key={match.id}
                                className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5 last:border-b-0 hover:bg-slate-100"
                            >
                                <span className="font-medium">{match.team}</span>
                                <span className="text-xs text-slate-500">
                                    {match.runs}/{match.wickets}
                                </span>
                            </li>
                        ))
                    ) : (
                        <li className="px-4 py-2.5 text-slate-500">No matches found</li>
                    )}
                </ul>
            )}
        </div>
    );
}

export default SearchBar;
