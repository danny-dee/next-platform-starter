'use client';

import { useActionState, useEffect, useState } from 'react';
import Link from 'next/link';
import { joinWaitlistAction } from '../app/actions';

const TRACKS = [
    ['jamb', 'JAMB UTME'],
    ['waec', 'WAEC / NECO'],
    ['university', 'University / Polytechnic course'],
    ['professional', 'Professional exam (ICAN, CIBN, …)'],
    ['other', 'Something else']
];

export function WaitlistForm({ refCode = '', founding = false, source = 'landing', mockScore = null, dark = false, submitLabel }) {
    const [state, action, pending] = useActionState(joinWaitlistAction, null);
    const [ref, setRef] = useState(refCode);
    useEffect(() => {
        // Remember who referred this visitor, so the referral still counts if they join later (e.g. after the mock).
        try {
            if (refCode) localStorage.setItem('akada_ref', refCode);
            else setRef(localStorage.getItem('akada_ref') || '');
        } catch {}
    }, [refCode]);

    if (state?.ok) return <Joined state={state} founding={founding} dark={dark} />;

    const labelCls = dark ? 'label text-white' : 'label';
    return (
        <form action={action} className="grid gap-4 sm:grid-cols-2">
            <input type="hidden" name="ref" value={ref} />
            <input type="hidden" name="source" value={source} />
            <input type="hidden" name="founding" value={founding ? 'yes' : 'no'} />
            {mockScore !== null && <input type="hidden" name="mockScore" value={mockScore} />}
            <div aria-hidden="true" className="absolute -left-[9999px]">
                <label>
                    Website <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
            </div>
            <div>
                <label htmlFor={`name-${source}`} className={labelCls}>
                    Your name
                </label>
                <input id={`name-${source}`} name="name" required minLength={2} autoComplete="given-name" className="field" placeholder="e.g. Tolu" />
            </div>
            <div>
                <label htmlFor={`phone-${source}`} className={labelCls}>
                    WhatsApp number
                </label>
                <input id={`phone-${source}`} name="phone" required inputMode="tel" autoComplete="tel" className="field" placeholder="0803 123 4567" />
            </div>
            <div>
                <label htmlFor={`track-${source}`} className={labelCls}>
                    What are you studying for?
                </label>
                <select id={`track-${source}`} name="track" className="field" defaultValue={source.startsWith('mock') ? 'jamb' : ''} required>
                    <option value="" disabled>
                        Choose one
                    </option>
                    {TRACKS.map(([v, l]) => (
                        <option key={v} value={v}>
                            {l}
                        </option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor={`school-${source}`} className={labelCls}>
                    School or institution <span className={dark ? 'font-normal text-[#c6d2ca]' : 'font-normal text-muted'}>(optional)</span>
                </label>
                <input id={`school-${source}`} name="school" className="field" placeholder="e.g. Kings College / UNILAG" />
            </div>
            {state?.error && (
                <p role="alert" className="rounded-xl bg-[#fde8e4] px-4 py-3 text-sm font-medium text-[#8a1c0c] sm:col-span-2">
                    {state.error}
                </p>
            )}
            <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                <button type="submit" disabled={pending} className={`btn ${dark ? 'btn-sun' : 'btn-primary'} grow sm:grow-0`}>
                    {pending ? 'Saving…' : submitLabel || 'Join the waitlist'}
                </button>
                <span className={`text-sm ${dark ? 'text-[#c6d2ca]' : 'text-muted'}`}>Free. We’ll only message you about Akada.</span>
            </div>
        </form>
    );
}

function Joined({ state, founding, dark }) {
    const [origin, setOrigin] = useState('');
    const [copied, setCopied] = useState(false);
    useEffect(() => setOrigin(window.location.origin), []);

    const link = `${origin}/?ref=${state.code}`;
    const message = `I just joined Akada — a study AI for JAMB, WAEC, uni courses and more. Take their free JAMB mock and get instant results: ${link}`;
    const muted = dark ? 'text-[#c6d2ca]' : 'text-ink-soft';

    async function copy() {
        try {
            await navigator.clipboard.writeText(link);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            /* clipboard blocked: the link is visible to copy by hand */
        }
    }

    return (
        <div className="flex flex-col gap-4" role="status">
            <h3 className={`text-2xl font-bold ${dark ? 'text-white' : ''}`}>
                {founding ? 'Your Founding Akada spot is reserved.' : state.existing ? 'You’re already on the list!' : 'You’re in!'}
                {state.position > 0 && <span className="text-sun"> #{state.position}</span>}
            </h3>
            <p className={muted}>
                {founding
                    ? 'We’ll message you on WhatsApp before launch with the founding price and how to pay. Nothing to pay today.'
                    : 'We’ll message you on WhatsApp when early access opens.'}{' '}
                <strong className={dark ? 'text-white' : 'text-ink'}>Invite 3 friends with your link to move to the front of the queue.</strong>
            </p>
            <div className={`flex flex-wrap items-center gap-2 rounded-xl p-2 ${dark ? 'bg-forest-2' : 'bg-paper'}`}>
                <code className={`min-w-0 grow truncate px-2 text-sm ${dark ? 'text-white' : 'text-ink'}`}>{link}</code>
                <button type="button" onClick={copy} className={`btn ${dark ? 'btn-sun' : 'btn-dark'} min-h-11 px-4 text-sm`}>
                    {copied ? 'Copied' : 'Copy link'}
                </button>
            </div>
            <div className="flex flex-wrap gap-3">
                <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    Share on WhatsApp
                </a>
                <Link href={`/status?code=${state.code}`} className={`btn ${dark ? 'border-[1.5px] border-white text-white hover:bg-white hover:text-ink' : 'btn-outline'}`}>
                    Track my referrals
                </Link>
            </div>
            <p className={`text-sm ${muted}`}>
                Your referral code is <strong>{state.code}</strong>. Save it to check your referrals later.
            </p>
        </div>
    );
}
