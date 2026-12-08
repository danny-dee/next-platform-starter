import Link from 'next/link';

export function Logo({ className = '' }) {
    return (
        <span className={`flex items-center gap-2.5 ${className}`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-brand font-display text-xl font-bold text-white">
                a
            </span>
            <span className="font-display text-2xl font-bold tracking-tight">akada</span>
        </span>
    );
}

export function SiteHeader() {
    return (
        <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
            <Link href="/" className="text-ink no-underline" aria-label="Akada home">
                <Logo />
            </Link>
            <nav aria-label="Main" className="flex flex-wrap items-center gap-2">
                <Link href="/mock" className="btn px-4 text-ink hover:bg-mint">
                    Free JAMB mock
                </Link>
                <Link href="/#join" className="btn btn-dark px-5">
                    Join the waitlist
                </Link>
            </nav>
        </header>
    );
}

export function SiteFooter() {
    return (
        <footer className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-4 px-5 py-10 text-sm text-muted sm:px-8">
            <span>
                <strong className="font-display text-ink">akada</strong> — a JSF Africa Co product
            </span>
            <span className="flex gap-5">
                <Link href="/mock" className="text-brand">
                    Free mock
                </Link>
                <Link href="/status" className="text-brand">
                    Check my referrals
                </Link>
                <Link href="/#join" className="text-brand">
                    Waitlist
                </Link>
            </span>
        </footer>
    );
}
