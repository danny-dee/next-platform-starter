import Link from 'next/link';
import { WaitlistForm } from '../components/waitlist-form';
import { waitlistCount } from '../lib/waitlist';

export const dynamic = 'force-dynamic';

const FEATURES = [
    ['01', 'Study notes', 'Topic-by-topic explanations, key definitions, worked examples, summaries and flashcards — built from your syllabus.'],
    ['02', 'Practice', 'Drill any topic at the difficulty you choose, with an explanation for every answer.'],
    ['03', 'CBT Arena', 'Full timed exams: countdown, question map, flag for review, auto-submit when time is up.'],
    ['04', 'Instant grading', 'Your score, grade, time used and the exact topics to revise — the moment you submit.'],
    ['05', 'AI Tutor', 'Ask anything: explain from scratch, why an answer is right, more questions, a revision timetable.'],
    ['06', 'Progress', 'Scores over time, strongest and weakest topics, study streaks and weekly improvement.']
];

const AUDIENCES = [
    ['Secondary school', 'JAMB, WAEC, NECO', 'Syllabus-aligned notes, topic drills and full CBT mocks timed like the real thing.'],
    ['University & poly', 'Any course code', 'GST 101, BIO 201, MTH 202 — pick your institution and Akada maps your course.'],
    ['Professional', 'ICAN, CIBN and more', 'Structured revision and practice papers for certification exams.'],
    ['Any learner', 'Your own topic', 'Upload your lecture notes or type a topic. Akada turns it into lessons and quizzes.']
];

export default async function HomePage({ searchParams }) {
    const params = await searchParams;
    const ref = typeof params?.ref === 'string' ? params.ref.slice(0, 12) : '';
    let count = 0;
    try {
        count = await waitlistCount();
    } catch {
        count = 0;
    }

    return (
        <>
            {/* HERO */}
            <section className="mx-auto flex max-w-6xl flex-col items-center gap-7 px-5 pt-12 pb-20 text-center sm:px-8 sm:pt-16">
                <span className="rounded-full bg-mint px-4 py-2 text-sm font-semibold text-brand">Your study AI — for every student, every course</span>
                <h1 className="max-w-4xl text-5xl leading-[1.02] font-bold tracking-[-0.04em] sm:text-7xl lg:text-[84px]">
                    Everybody fit be <span className="rounded-2xl bg-sun px-3">Akada.</span>
                </h1>
                <p className="max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                    Type any subject, course code or exam. Akada builds your notes, practice questions and timed CBT tests, marks them instantly, and shows you exactly
                    what to fix next.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                    <Link href="/mock" className="btn btn-primary btn-lg px-7 text-lg">
                        Take the free JAMB mock
                    </Link>
                    <a href="#join" className="btn btn-outline px-7 text-lg">
                        Join the waitlist
                    </a>
                </div>
                <p className="text-sm text-muted">
                    No sign-up needed for the mock. 15 questions, instant results.
                    {count >= 100 && <> · {count.toLocaleString()} students already on the waitlist</>}
                </p>
            </section>

            {/* WHO IT'S FOR */}
            <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
                <h2 className="text-3xl font-bold sm:text-4xl">Built for anyone who has to learn something</h2>
                <p className="mt-2 mb-8 text-lg text-ink-soft">One study AI, organised around what you’re preparing for.</p>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {AUDIENCES.map(([eyebrow, title, body]) => (
                        <div key={title} className="card flex flex-col gap-2.5 p-7">
                            <span className="eyebrow">{eyebrow}</span>
                            <h3 className="text-xl font-bold">{title}</h3>
                            <p className="leading-relaxed text-ink-soft">{body}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* FEATURES */}
            <section className="bg-forest text-[#f2f5f0]">
                <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
                    <h2 className="text-3xl font-bold text-white sm:text-4xl">Prepare. Practise. Measure. Improve.</h2>
                    <p className="mt-2 mb-10 max-w-2xl text-lg text-[#b9c7be]">Everything you need in one loop — and Akada keeps track of where you are in it.</p>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {FEATURES.map(([num, title, body]) => (
                            <div key={num} className="flex flex-col gap-3 rounded-2xl border border-[#24503a] bg-forest-2 p-7">
                                <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-xl bg-sun font-display font-bold text-ink">
                                    {num}
                                </span>
                                <h3 className="text-xl font-bold text-white">{title}</h3>
                                <p className="leading-relaxed text-[#c6d2ca]">{body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TASTE */}
            <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
                <div className="flex flex-col items-start gap-8 rounded-3xl bg-mint p-8 sm:p-12 lg:flex-row lg:items-center">
                    <div className="flex-1">
                        <span className="eyebrow">Try it before it launches</span>
                        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Take a free JAMB mock — right now</h2>
                        <p className="mt-3 text-lg leading-relaxed text-ink-soft">
                            Pick a subject, beat the clock, and get your score, a topic-by-topic breakdown and an explanation for every question the moment you submit.
                        </p>
                    </div>
                    <Link href="/mock" className="btn btn-dark px-8 text-lg">
                        Start the free mock
                    </Link>
                </div>
            </section>

            {/* JOIN */}
            <section id="join" className="scroll-mt-6 bg-brand">
                <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.3fr] lg:items-start">
                    <div className="text-white">
                        <h2 className="text-4xl font-bold sm:text-5xl">Get early access</h2>
                        <p className="mt-4 text-lg leading-relaxed text-[#e3efe7]">
                            Join the waitlist and be first in when Akada opens. Invite 3 friends with your personal link to move to the front of the queue.
                        </p>
                        <ul className="mt-6 flex flex-col gap-2 text-[#e3efe7]">
                            <li>· Early access before the public launch</li>
                            <li>· First chance at the Founding Akada price</li>
                            <li>· New free mocks sent to your WhatsApp</li>
                        </ul>
                    </div>
                    <div className="card p-6 sm:p-8">
                        <WaitlistForm refCode={ref} source="landing" />
                    </div>
                </div>
            </section>
        </>
    );
}
