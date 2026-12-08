import { notFound } from 'next/navigation';
import { isAdmin } from '../../lib/admin';
import { allSignups, STUDY_TRACKS } from '../../lib/waitlist';
import { all } from '../../lib/store';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin', robots: { index: false, follow: false } };

const pct = (a, b) => (b ? `${Math.round((a / b) * 100)}%` : '—');

export default async function AdminPage({ searchParams }) {
    const { key } = await searchParams;
    if (!isAdmin(key)) notFound();

    const [people, attempts] = await Promise.all([allSignups(), all('mock-attempts')]);
    const founding = people.filter((p) => p.founding).length;
    const referred = people.filter((p) => p.referredBy).length;
    const firstAttempts = attempts.filter((a) => a.attemptNumber === 1).length;
    const repeatAttempts = attempts.filter((a) => a.attemptNumber === 2).length;
    const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString();
    const thisWeek = people.filter((p) => p.joinedAt >= weekAgo).length;

    const byTrack = Object.entries(STUDY_TRACKS).map(([k, label]) => [label, people.filter((p) => p.track === k).length]);
    const schools = Object.entries(
        people.reduce((acc, p) => {
            const s = (p.school || '').trim();
            if (s) acc[s] = (acc[s] || 0) + 1;
            return acc;
        }, {})
    )
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);
    const topReferrers = [...people].sort((a, b) => (b.referrals || 0) - (a.referrals || 0)).filter((p) => p.referrals > 0).slice(0, 10);
    const bySubject = Object.entries(
        attempts.reduce((acc, a) => {
            acc[a.subject] ??= { n: 0, sum: 0 };
            acc[a.subject].n++;
            acc[a.subject].sum += a.percent;
            return acc;
        }, {})
    );

    const k = encodeURIComponent(key);
    return (
        <div className="mx-auto max-w-6xl px-5 pt-6 pb-16 sm:px-8">
            <h1 className="text-4xl font-bold">Akada launch dashboard</h1>
            <p className="mt-1 text-muted">Keep this page’s link private — it contains phone numbers.</p>

            <h2 className="mt-8 mb-3 text-xl font-bold">Funnel</h2>
            <div className="overflow-x-auto">
                <table className="card w-full min-w-[560px] text-left text-sm">
                    <thead className="text-muted">
                        <tr>
                            <th className="p-3">Stage</th>
                            <th className="p-3">Now</th>
                            <th className="p-3">Target</th>
                            <th className="p-3">Rate</th>
                        </tr>
                    </thead>
                    <tbody>
                        <Row stage="Waitlist sign-ups" now={people.length} target="1,000" rate={`${thisWeek} this week`} />
                        <Row stage="Mock takers (first attempts)" now={firstAttempts} target="30–40% of list" rate={`${pct(firstAttempts, people.length)} of list`} />
                        <Row stage="Took a second mock" now={repeatAttempts} target="40%+ of takers" rate={pct(repeatAttempts, firstAttempts)} />
                        <Row stage="Founding spots reserved" now={founding} target="5–10% of active" rate={pct(founding, firstAttempts)} />
                        <Row stage="Joined via a referral" now={referred} target="—" rate={pct(referred, people.length)} />
                    </tbody>
                </table>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
                <List title="What they study" rows={byTrack} />
                <List title="Top schools" rows={schools} empty="No schools entered yet" />
                <List
                    title="Mock average by subject"
                    rows={bySubject.map(([s, v]) => [`${s} (${v.n})`, `${Math.round(v.sum / v.n)}%`])}
                    empty="No attempts yet"
                />
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
                <List title="Top referrers — reward these" rows={topReferrers.map((p) => [`${p.name} · ${p.school || p.phone}`, p.referrals])} empty="No referrals yet" />
                <div className="card p-5">
                    <h2 className="mb-3 text-base font-bold">Download</h2>
                    <div className="flex flex-wrap gap-3">
                        <a className="btn btn-dark" href={`/admin/export?key=${k}&type=waitlist`}>
                            Waitlist CSV
                        </a>
                        <a className="btn btn-outline" href={`/admin/export?key=${k}&type=mocks`}>
                            Mock attempts CSV
                        </a>
                    </div>
                </div>
            </div>

            <h2 className="mt-8 mb-3 text-xl font-bold">Latest sign-ups</h2>
            <div className="overflow-x-auto">
                <table className="card w-full min-w-[720px] text-left text-sm">
                    <thead className="text-muted">
                        <tr>
                            {['#', 'Name', 'WhatsApp', 'Studying', 'School', 'Refs', 'Founding', 'Mock', 'Joined'].map((h) => (
                                <th key={h} className="p-3">
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {[...people]
                            .reverse()
                            .slice(0, 50)
                            .map((p) => (
                                <tr key={p.phone} className="border-t border-line">
                                    <td className="p-3">{p.position}</td>
                                    <td className="p-3">{p.name}</td>
                                    <td className="p-3">
                                        <a href={`https://wa.me/${p.phone}`} className="text-brand">
                                            +{p.phone}
                                        </a>
                                    </td>
                                    <td className="p-3">{STUDY_TRACKS[p.track]}</td>
                                    <td className="p-3">{p.school}</td>
                                    <td className="p-3">{p.referrals || 0}</td>
                                    <td className="p-3">{p.founding ? 'Yes' : ''}</td>
                                    <td className="p-3">{p.mockScore != null ? `${p.mockScore}%` : ''}</td>
                                    <td className="p-3">{p.joinedAt?.slice(0, 10)}</td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function Row({ stage, now, target, rate }) {
    return (
        <tr className="border-t border-line">
            <td className="p-3 font-medium">{stage}</td>
            <td className="p-3 font-display text-lg font-bold">{now.toLocaleString()}</td>
            <td className="p-3 text-muted">{target}</td>
            <td className="p-3">{rate}</td>
        </tr>
    );
}

function List({ title, rows, empty = '—' }) {
    return (
        <div className="card p-5">
            <h2 className="mb-3 text-base font-bold">{title}</h2>
            {rows.length === 0 ? (
                <p className="text-sm text-muted">{empty}</p>
            ) : (
                <ul className="flex flex-col gap-1.5 text-sm">
                    {rows.map(([label, value]) => (
                        <li key={label} className="flex justify-between gap-3">
                            <span className="truncate">{label}</span>
                            <strong>{value}</strong>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
