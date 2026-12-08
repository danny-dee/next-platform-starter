import Link from 'next/link';
import { lookupByCode } from '../../lib/waitlist';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'My referrals', robots: { index: false } };

export default async function StatusPage({ searchParams }) {
    const params = await searchParams;
    const code = typeof params?.code === 'string' ? params.code.trim().toLowerCase().slice(0, 12) : '';
    const person = code ? await lookupByCode(code).catch(() => null) : null;
    const referrals = person?.referrals || 0;
    const goal = 3;

    return (
        <div className="mx-auto max-w-2xl px-5 pt-8 pb-16 sm:px-8">
            <h1 className="text-4xl font-bold">My referrals</h1>
            <form className="mt-6 flex flex-wrap gap-3" action="/status">
                <label htmlFor="code" className="sr-only">
                    Referral code
                </label>
                <input id="code" name="code" defaultValue={code} placeholder="Enter your referral code" className="field max-w-xs" required />
                <button type="submit" className="btn btn-dark">
                    Check
                </button>
            </form>

            {code && !person && <p className="mt-6 rounded-xl bg-cream p-4">We couldn’t find that code. Check it and try again.</p>}

            {person && (
                <div className="card mt-8 flex flex-col gap-4 p-7">
                    <p className="text-lg">
                        Hi <strong>{person.name}</strong> — you’re <strong>#{person.position}</strong> on the waitlist
                        {person.founding && ' with a reserved Founding Akada spot'}.
                    </p>
                    <div>
                        <div className="font-display text-6xl font-bold">{referrals}</div>
                        <div className="text-muted">friend{referrals === 1 ? '' : 's'} joined with your link</div>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-[#eceee9]" aria-hidden="true">
                        <div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, (referrals / goal) * 100)}%` }} />
                    </div>
                    <p className="text-ink-soft">
                        {referrals >= goal
                            ? 'You’ve unlocked priority early access. You’ll be among the first in.'
                            : `Invite ${goal - referrals} more to unlock priority early access.`}
                    </p>
                    <Link href={`/?ref=${person.code}`} className="text-brand">
                        Your link: /?ref={person.code}
                    </Link>
                </div>
            )}
        </div>
    );
}
