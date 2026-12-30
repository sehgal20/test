function ScoreCard({ match }) {
    return (
        <article className="flex min-w-0 flex-col rounded-2xl bg-ink p-5 text-sky-300 shadow-[0_4px_0_#12203425]
            nth-[3n+2]:text-[#ff9365] nth-[3n+3]:text-amber-300 xl:px-6">
            <div className="mb-4 flex items-center gap-3">
                <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 shrink-0 fill-current">
                    <path d="M10 3 4 6 0 14l6 3 2-4v16h16V13l2 4 6-3-4-8-6-3-6 5z" />
                    <path d="m10 3 3 6 3-1 3 1 3-6M1 12l6 3m18 0 6-3M8 26h16" fill="none" stroke="var(--color-ink)" strokeWidth="1.5" />
                    <path d="M12 2h8l-4 4z" />
                </svg>
                <h3 className="flex-1 font-display text-2xl tracking-wide wrap-anywhere text-paper uppercase">
                    {match.team}
                </h3>
                <p className="flex items-center gap-2 rounded-full bg-emerald-300/10 px-3 py-1
                    text-xs font-bold tracking-wider text-emerald-300 uppercase">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                    <span className="sr-only">Status: </span>
                    {match.balls === 6 ? "Completed" : "Live"}
                </p>
            </div>

            <div className="mt-auto flex items-end justify-between gap-2 text-paper">
                <p className="font-display text-5xl leading-none">
                    {match.runs}<span className="mx-1 text-flame">/</span>{match.wickets}
                </p>
                <p className="text-sm font-semibold text-slate-300">
                    Balls: <strong className="ml-1 text-base text-paper">{match.balls}/6</strong>
                </p>
            </div>

            <div className="over-strip mt-4 grid h-8 grid-cols-6 justify-items-center">
                {match.over.map((ball, index) => (
                    <span key={index} className="grid size-8 place-items-center rounded-full bg-paper font-bold text-ink">
                        {ball}{" "}
                    </span>
                ))}
            </div>
        </article>
    );
}

export default ScoreCard;
