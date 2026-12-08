'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { recordMockAttemptAction } from '../actions';
import { WaitlistForm } from '../../components/waitlist-form';

const LETTERS = ['A', 'B', 'C', 'D'];

function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function fmt(seconds) {
    const s = Math.max(0, Math.round(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function grade(pct) {
    if (pct >= 75) return { letter: 'A', label: 'Excellent performance' };
    if (pct >= 60) return { letter: 'B', label: 'Good performance' };
    if (pct >= 50) return { letter: 'C', label: 'Fair — you’re getting there' };
    if (pct >= 40) return { letter: 'D', label: 'Needs more work' };
    return { letter: 'F', label: 'Keep practising — this is where improvement starts' };
}

export function MockExam({ subjects }) {
    const [phase, setPhase] = useState('setup'); // setup | exam | results
    const [subjectId, setSubjectId] = useState(subjects[0].id);
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [flags, setFlags] = useState({});
    const [current, setCurrent] = useState(0);
    const [endAt, setEndAt] = useState(0);
    const [startedAt, setStartedAt] = useState(0);
    const [now, setNow] = useState(0);
    const [result, setResult] = useState(null);
    const [confirming, setConfirming] = useState(false);
    const topRef = useRef(null);

    const subject = subjects.find((s) => s.id === subjectId);
    const remaining = endAt ? (endAt - now) / 1000 : subject.minutes * 60;

    function start() {
        const qs = shuffle(subject.questions);
        setQuestions(qs);
        setAnswers({});
        setFlags({});
        setCurrent(0);
        const t = Date.now();
        setStartedAt(t);
        setNow(t);
        setEndAt(t + subject.minutes * 60 * 1000);
        setResult(null);
        setConfirming(false);
        setPhase('exam');
        window.scrollTo({ top: 0 });
    }

    function submit(auto = false) {
        const used = Math.min((Date.now() - startedAt) / 1000, subject.minutes * 60);
        let correct = 0;
        const byTopic = {};
        questions.forEach((q, i) => {
            const ok = answers[i] === q.answer;
            if (ok) correct++;
            byTopic[q.topic] ??= { topic: q.topic, correct: 0, total: 0 };
            byTopic[q.topic].total++;
            if (ok) byTopic[q.topic].correct++;
        });
        const total = questions.length;
        const answered = Object.keys(answers).length;
        const pct = Math.round((correct / total) * 100);
        const topics = Object.values(byTopic)
            .map((t) => ({ ...t, pct: Math.round((t.correct / t.total) * 100) }))
            .sort((a, b) => a.pct - b.pct);

        let attemptNumber = 1;
        let ref = '';
        try {
            attemptNumber = Number(localStorage.getItem('akada_mock_attempts') || 0) + 1;
            localStorage.setItem('akada_mock_attempts', String(attemptNumber));
            ref = localStorage.getItem('akada_ref') || '';
        } catch {}
        recordMockAttemptAction({
            subject: subjectId,
            correct,
            secondsUsed: used,
            attemptNumber,
            ref,
            device: window.innerWidth < 640 ? 'phone' : 'desktop'
        });

        setResult({ correct, total, answered, pct, used, topics, auto, attemptNumber });
        setPhase('results');
        window.scrollTo({ top: 0 });
    }

    // Countdown
    useEffect(() => {
        if (phase !== 'exam') return;
        const id = setInterval(() => setNow(Date.now()), 500);
        return () => clearInterval(id);
    }, [phase]);

    // Auto-submit when time runs out
    useEffect(() => {
        if (phase === 'exam' && endAt && now >= endAt) submit(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [now, phase, endAt]);

    // Warn before leaving mid-exam
    useEffect(() => {
        if (phase !== 'exam') return;
        const warn = (e) => {
            e.preventDefault();
            e.returnValue = '';
        };
        window.addEventListener('beforeunload', warn);
        return () => window.removeEventListener('beforeunload', warn);
    }, [phase]);

    if (phase === 'setup') return <Setup subjects={subjects} subjectId={subjectId} setSubjectId={setSubjectId} onStart={start} />;
    if (phase === 'results') return <Results result={result} subject={subject} questions={questions} answers={answers} onRetake={start} onChange={() => setPhase('setup')} />;

    const q = questions[current];
    const answeredCount = Object.keys(answers).length;
    const unanswered = questions.length - answeredCount;
    const low = remaining <= 60;

    return (
        <div ref={topRef} className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
            {/* Exam bar */}
            <div className="sticky top-0 z-10 -mx-5 mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper/95 px-5 py-3 backdrop-blur sm:-mx-8 sm:px-8">
                <div>
                    <div className="text-sm text-muted">JAMB mock · {subject.name}</div>
                    <div className="font-semibold">
                        Question {current + 1} of {questions.length} · {answeredCount} answered
                    </div>
                </div>
                <div
                    role="timer"
                    aria-live={low ? 'assertive' : 'off'}
                    aria-label={`Time remaining ${fmt(remaining)}`}
                    className={`rounded-xl px-4 py-2 font-display text-2xl font-bold tabular-nums ${low ? 'bg-[#fde8e4] text-[#8a1c0c]' : 'bg-white text-ink'}`}
                >
                    {fmt(remaining)}
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
                {/* Question */}
                <div className="card p-6 sm:p-8">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <span className="eyebrow">{q.topic}</span>
                        <button
                            type="button"
                            onClick={() => setFlags((f) => ({ ...f, [current]: !f[current] }))}
                            aria-pressed={Boolean(flags[current])}
                            className={`btn min-h-11 px-4 text-sm ${flags[current] ? 'bg-sun text-ink' : 'border border-line text-ink hover:bg-paper'}`}
                        >
                            {flags[current] ? 'Flagged for review' : 'Flag for review'}
                        </button>
                    </div>
                    <p className="mb-6 text-lg leading-relaxed font-medium sm:text-xl">{q.q}</p>
                    <fieldset>
                        <legend className="sr-only">Choose an answer</legend>
                        <div className="flex flex-col gap-3">
                            {q.options.map((opt, i) => {
                                const selected = answers[current] === i;
                                return (
                                    <label
                                        key={i}
                                        className={`flex min-h-14 cursor-pointer items-center gap-4 rounded-xl border-[1.5px] px-4 py-3 transition-colors ${
                                            selected ? 'border-brand bg-mint' : 'border-line bg-white hover:border-[#c9cec6]'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name={`q-${current}`}
                                            className="sr-only"
                                            checked={selected}
                                            onChange={() => setAnswers((a) => ({ ...a, [current]: i }))}
                                        />
                                        <span
                                            aria-hidden="true"
                                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display font-bold ${
                                                selected ? 'bg-brand text-white' : 'bg-paper text-ink'
                                            }`}
                                        >
                                            {LETTERS[i]}
                                        </span>
                                        <span className="text-base">{opt}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </fieldset>
                    <div className="mt-8 flex flex-wrap justify-between gap-3">
                        <button type="button" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)} className="btn btn-outline">
                            Previous
                        </button>
                        {current < questions.length - 1 ? (
                            <button type="button" onClick={() => setCurrent((c) => c + 1)} className="btn btn-dark">
                                Next
                            </button>
                        ) : (
                            <button type="button" onClick={() => setConfirming(true)} className="btn btn-primary">
                                Finish & submit
                            </button>
                        )}
                    </div>
                </div>

                {/* Navigator */}
                <aside className="card h-fit p-5" aria-label="Question navigator">
                    <h2 className="mb-3 text-base font-bold">Questions</h2>
                    <div className="grid grid-cols-5 gap-2">
                        {questions.map((_, i) => {
                            const isAnswered = answers[i] !== undefined;
                            const cls =
                                i === current
                                    ? 'ring-2 ring-ink ring-offset-1 '
                                    : '';
                            const fill = flags[i] ? 'bg-sun text-ink' : isAnswered ? 'bg-brand text-white' : 'bg-paper text-ink';
                            return (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => setCurrent(i)}
                                    aria-label={`Question ${i + 1}${isAnswered ? ', answered' : ''}${flags[i] ? ', flagged' : ''}`}
                                    aria-current={i === current ? 'step' : undefined}
                                    className={`h-11 rounded-lg text-sm font-semibold ${cls}${fill}`}
                                >
                                    {i + 1}
                                </button>
                            );
                        })}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-brand" />Answered</span>
                        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-sun" />Flagged</span>
                        <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded border border-line bg-paper" />Not answered</span>
                    </div>
                    <button type="button" onClick={() => setConfirming(true)} className="btn btn-primary mt-5 w-full">
                        Submit exam
                    </button>
                </aside>
            </div>

            {confirming && (
                <div className="fixed inset-0 z-20 flex items-center justify-center bg-ink/50 p-5" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
                    <div className="card w-full max-w-md p-7">
                        <h2 id="confirm-title" className="text-2xl font-bold">
                            Submit your exam?
                        </h2>
                        <p className="mt-2 text-ink-soft">
                            {unanswered > 0
                                ? `You have ${unanswered} unanswered question${unanswered === 1 ? '' : 's'}${Object.values(flags).some(Boolean) ? ' and some flagged for review' : ''}. You still have ${fmt(remaining)} left.`
                                : `You’ve answered every question. You still have ${fmt(remaining)} left.`}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <button type="button" onClick={() => submit(false)} className="btn btn-primary" autoFocus>
                                Yes, submit
                            </button>
                            <button type="button" onClick={() => setConfirming(false)} className="btn btn-outline">
                                Keep working
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function Setup({ subjects, subjectId, setSubjectId, onStart }) {
    const subject = subjects.find((s) => s.id === subjectId);
    return (
        <div className="mx-auto max-w-4xl px-5 pt-8 pb-16 sm:px-8">
            <span className="eyebrow">Free · No sign-up</span>
            <h1 className="mt-2 text-4xl font-bold sm:text-5xl">Free JAMB CBT mock</h1>
            <p className="mt-3 max-w-2xl text-lg text-ink-soft">
                Pick a subject and beat the clock. You’ll get your score, grade, a topic-by-topic breakdown and an explanation for every question the moment you submit.
            </p>

            <fieldset className="mt-8">
                <legend className="mb-3 font-semibold">Choose a subject</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                    {subjects.map((s) => {
                        const on = s.id === subjectId;
                        return (
                            <label
                                key={s.id}
                                className={`flex min-h-16 cursor-pointer items-center justify-between gap-4 rounded-2xl border-[1.5px] bg-white px-5 py-4 ${
                                    on ? 'border-brand ring-2 ring-brand/20' : 'border-line hover:border-[#c9cec6]'
                                }`}
                            >
                                <input type="radio" name="subject" value={s.id} checked={on} onChange={() => setSubjectId(s.id)} className="sr-only" />
                                <span className="font-display text-lg font-bold">{s.name}</span>
                                <span className="text-sm text-muted">
                                    {s.questions.length} Qs · {s.minutes} min
                                </span>
                            </label>
                        );
                    })}
                </div>
            </fieldset>

            <div className="card mt-6 p-6">
                <h2 className="text-lg font-bold">Before you start</h2>
                <ul className="mt-2 flex flex-col gap-1.5 text-ink-soft">
                    <li>· {subject.questions.length} questions in {subject.minutes} minutes — about the pace of the real UTME.</li>
                    <li>· Move between questions freely, and flag any you want to come back to.</li>
                    <li>· The exam submits itself when the timer reaches zero.</li>
                    <li>· These are original practice questions written to the JAMB syllabus, not past questions.</li>
                </ul>
            </div>

            <button type="button" onClick={onStart} className="btn btn-primary mt-8 w-full px-8 text-lg sm:w-auto">
                Start {subject.name} mock
            </button>
        </div>
    );
}

function Results({ result, subject, questions, answers, onRetake, onChange }) {
    const [filter, setFilter] = useState('wrong');
    const g = grade(result.pct);
    const weak = result.topics.filter((t) => t.pct < 60).map((t) => t.topic);
    const review = useMemo(
        () => questions.map((q, i) => ({ q, i, mine: answers[i], ok: answers[i] === q.answer })).filter((r) => (filter === 'all' ? true : !r.ok)),
        [questions, answers, filter]
    );

    return (
        <div className="mx-auto max-w-6xl px-5 pt-6 pb-16 sm:px-8">
            {result.auto && <p className="mb-4 rounded-xl bg-cream px-4 py-3 font-medium">Time’s up — your exam was submitted automatically.</p>}

            <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
                {/* Score */}
                <section className="card flex flex-col gap-6 p-7 sm:p-8" aria-labelledby="score-title">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <h1 id="score-title" className="text-base font-normal text-muted">
                                JAMB {subject.name} · CBT mock results
                            </h1>
                            <div className="font-display text-7xl leading-none font-bold tracking-tight">{result.pct}%</div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink font-display text-3xl font-bold text-white" aria-label={`Grade ${g.letter}`}>
                                {g.letter}
                            </span>
                        </div>
                    </div>
                    <p className="-mt-3 font-semibold text-brand">{g.label}</p>
                    <div className="grid grid-cols-3 gap-3">
                        <Stat value={result.correct} label="Correct" />
                        <Stat value={result.total - result.correct} label={result.answered < result.total ? 'Wrong / skipped' : 'Incorrect'} />
                        <Stat value={fmt(result.used)} label="Time used" />
                    </div>
                    <div>
                        <h2 className="mb-3 text-base font-bold">Topic breakdown</h2>
                        <ul className="flex flex-col gap-2.5">
                            {result.topics.map((t) => (
                                <li key={t.topic} className="flex items-center gap-3 text-sm">
                                    <span className="w-36 shrink-0 sm:w-44">{t.topic}</span>
                                    <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#eceee9]" aria-hidden="true">
                                        <span className={`block h-full rounded-full ${t.pct < 60 ? 'bg-[#d9822b]' : 'bg-brand'}`} style={{ width: `${Math.max(t.pct, 3)}%` }} />
                                    </span>
                                    <span className="w-14 text-right font-semibold">
                                        {t.correct}/{t.total}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="rounded-xl bg-cream p-4 leading-relaxed">
                        <strong>Next step: </strong>
                        {weak.length
                            ? `Revise ${weak.slice(0, 3).join(', ')}${weak.length > 3 ? ' and the other orange topics' : ''}, read the explanations below, then try again.`
                            : 'Strong all round. Try another subject — or retake to beat your time.'}
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <button type="button" onClick={onRetake} className="btn btn-dark">
                            Retake {subject.name}
                        </button>
                        <button type="button" onClick={onChange} className="btn btn-outline">
                            Try another subject
                        </button>
                    </div>
                </section>

                {/* Founding offer */}
                <section className="flex flex-col gap-5 rounded-2xl bg-forest p-7 text-[#f2f5f0] sm:p-8" aria-labelledby="founding-title">
                    <span className="w-fit rounded-full bg-sun px-3 py-1 text-xs font-bold tracking-widest text-ink uppercase">Founding Akada</span>
                    <h2 id="founding-title" className="text-3xl font-bold text-white">
                        This was 15 questions. Imagine this for your whole syllabus.
                    </h2>
                    <p className="leading-relaxed text-[#c6d2ca]">
                        Akada is opening to a small group of founding students first: unlimited timed mocks in every JAMB subject, an AI tutor that explains anything, and a readiness score that
                        tracks you all the way to exam day — at a founding price that won’t be offered again.
                    </p>
                    <p className="text-sm text-[#c6d2ca]">Reserve your spot now. Nothing to pay today — we’ll message you on WhatsApp before launch.</p>
                    <WaitlistForm founding dark source="mock-results" mockScore={result.pct} submitLabel="Reserve my founding spot" />
                </section>
            </div>

            {/* Review */}
            <section className="mt-10" aria-labelledby="review-title">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h2 id="review-title" className="text-2xl font-bold">
                        Review & explanations
                    </h2>
                    <div role="group" aria-label="Show" className="flex gap-2">
                        {[
                            ['wrong', 'Mistakes only'],
                            ['all', 'All questions']
                        ].map(([v, l]) => (
                            <button
                                key={v}
                                type="button"
                                aria-pressed={filter === v}
                                onClick={() => setFilter(v)}
                                className={`btn min-h-11 rounded-full px-4 text-sm ${filter === v ? 'bg-ink text-white' : 'border-[1.5px] border-[#c9cec6] text-ink'}`}
                            >
                                {l}
                            </button>
                        ))}
                    </div>
                </div>
                {review.length === 0 ? (
                    <p className="card p-6 text-ink-soft">No mistakes to review — every answer was correct.</p>
                ) : (
                    <ol className="flex flex-col gap-4">
                        {review.map(({ q, i, mine, ok }) => (
                            <li key={i} className="card p-6">
                                <div className="mb-2 flex flex-wrap items-center gap-3 text-sm">
                                    <span className="font-semibold">Question {i + 1}</span>
                                    <span className="text-muted">{q.topic}</span>
                                    <span className={`rounded-full px-2.5 py-0.5 font-semibold ${ok ? 'bg-mint text-brand' : 'bg-[#fde8e4] text-[#8a1c0c]'}`}>
                                        {ok ? 'Correct' : mine === undefined ? 'Not answered' : 'Incorrect'}
                                    </span>
                                </div>
                                <p className="mb-3 font-medium">{q.q}</p>
                                <ul className="mb-3 flex flex-col gap-1.5 text-sm">
                                    {q.options.map((opt, j) => {
                                        const isAns = j === q.answer;
                                        const isMine = j === mine;
                                        return (
                                            <li
                                                key={j}
                                                className={`rounded-lg px-3 py-2 ${isAns ? 'bg-mint font-semibold text-brand-dark' : isMine ? 'bg-[#fde8e4] text-[#8a1c0c]' : 'text-ink-soft'}`}
                                            >
                                                {LETTERS[j]}. {opt}
                                                {isAns && ' — correct answer'}
                                                {isMine && !isAns && ' — your answer'}
                                            </li>
                                        );
                                    })}
                                </ul>
                                <p className="rounded-lg bg-paper p-3 text-sm leading-relaxed">
                                    <strong>Why: </strong>
                                    {q.explain}
                                </p>
                            </li>
                        ))}
                    </ol>
                )}
            </section>

            <p className="mt-10 text-center text-sm text-muted">
                Enjoyed it? <Link href="/#join" className="font-semibold text-brand">Share Akada with a friend preparing for JAMB</Link>.
            </p>
        </div>
    );
}

function Stat({ value, label }) {
    return (
        <div className="rounded-xl bg-paper p-4">
            <div className="font-display text-3xl font-bold">{value}</div>
            <div className="text-sm text-muted">{label}</div>
        </div>
    );
}
