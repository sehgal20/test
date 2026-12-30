function Header() {
    return (
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div aria-hidden="true" className="flex items-center">
                <svg viewBox="0 0 28 26" className="-mr-1 w-4 fill-flame sm:w-7">
                    <path d="M5 2h23l-3 5zm-5 9h24l-1 5zm7 9h17l2 5z" />
                </svg>
                <img src="/cricket-ball.svg" alt="" className="size-7 sm:size-10" />
            </div>
            <span className="-skew-x-8 font-display text-xl leading-none tracking-wide text-paper uppercase max-[24rem]:w-[3.6em] sm:text-[1.75rem]">
                Gully Cricket
            </span>
        </div>
    );
}

export default Header;
