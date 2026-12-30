import CreateMatch from "../components/CreateMatch";
import Header from "../components/Header";
import SearchBar from "./SearchBar";
import cricketArt from "../assets/gully-cricket.jpg";

function Dashboard() {
    return (
        <div className="flex min-h-svh flex-col">
            <header className="relative z-10 flex items-center justify-between gap-4 bg-ink px-5 py-4
                max-[24rem]:gap-2 max-[24rem]:px-3 sm:px-[6%] sm:py-5">
                <Header />
                <SearchBar />
            </header>

            <main className="relative flex flex-1 flex-col overflow-hidden wide:justify-center">
                <section className="relative z-1 mx-auto w-full max-w-lg px-6 pt-10 pb-6 sm:px-8 sm:py-12
                    wide:mx-0 wide:ml-[7%] wide:w-[37%] wide:max-w-none wide:px-0">
                    <p className="flex items-center gap-3 text-xs font-extrabold tracking-[0.16em] uppercase lg:text-sm">
                        <span aria-hidden="true" className="h-4 w-7 -skew-x-22 border-x-[6px] border-flame bg-flame bg-clip-content px-[5px]" />
                        One over
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-flame" />
                        Six balls
                    </p>
                    <h1 className="mt-5 -skew-x-8 font-display text-[min(22vw,7.5rem)] leading-none whitespace-nowrap uppercase wide:text-[9.6vw]">
                        Game <span className="relative inline-block text-orange">
                            on.
                            <svg aria-hidden="true" viewBox="0 0 200 22" className="absolute top-[97%] -left-[8%] w-[116%] fill-orange">
                                <path d="M0 16Q62 -1 198 4l-24 2 25 2-58 1 20 2Q62 10 9 21l12-5z" />
                            </svg>
                        </span>
                    </h1>
                    <p className="mt-6 mb-7 leading-relaxed font-medium text-balance text-ink/80 sm:mt-8 sm:mb-9 lg:text-lg">
                        Enter your team name to start a new match.
                    </p>
                    <CreateMatch />
                </section>

                <img src={cricketArt} alt="" className="cricket-art mt-auto w-full" />
            </main>
        </div>
    );
}

export default Dashboard;
