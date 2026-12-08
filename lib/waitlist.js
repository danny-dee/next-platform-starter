import 'server-only';
import { randomBytes } from 'node:crypto';
import { store, all } from './store';

export const STUDY_TRACKS = {
    jamb: 'JAMB UTME',
    waec: 'WAEC / NECO',
    university: 'University / Polytechnic course',
    professional: 'Professional exam (ICAN, CIBN, …)',
    other: 'Something else'
};

// Normalise Nigerian numbers to 234XXXXXXXXXX; accept other international numbers as digits.
export function normalisePhone(raw) {
    let d = String(raw || '').replace(/[^\d+]/g, '');
    if (d.startsWith('+')) d = d.slice(1);
    if (d.startsWith('0') && d.length === 11) d = '234' + d.slice(1);
    if (/^[789]\d{9}$/.test(d)) d = '234' + d;
    if (!/^\d{10,15}$/.test(d)) return null;
    if (d.startsWith('234') && d.length !== 13) return null;
    return d;
}

function newCode() {
    // Readable referral code, e.g. "k7q2mx"
    const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
    const bytes = randomBytes(6);
    return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
}

const clean = (v, max = 80) =>
    String(v || '')
        .replace(/[\u0000-\u001f]/g, ' ')
        .trim()
        .slice(0, max);

/**
 * Add someone to the waitlist (or update them if their number is already on it).
 * Returns { ok, code, position, referrals, existing } or { ok:false, error }.
 */
export async function addToWaitlist(input) {
    const name = clean(input.name, 60);
    const phone = normalisePhone(input.phone);
    const track = STUDY_TRACKS[input.track] ? input.track : 'other';
    const school = clean(input.school, 100);
    const ref = clean(input.ref, 12).toLowerCase();
    const founding = Boolean(input.founding);
    const source = clean(input.source, 30) || 'landing';
    const mockScore = input.mockScore ?? null;

    if (name.length < 2) return { ok: false, error: 'Please enter your name.' };
    if (!phone) return { ok: false, error: 'Please enter a valid WhatsApp number, e.g. 0803 123 4567.' };

    const people = store('waitlist');
    const codes = store('referral-codes');

    const existing = await people.get(phone);
    if (existing) {
        const updated = {
            ...existing,
            founding: existing.founding || founding,
            foundingAt: existing.foundingAt || (founding ? new Date().toISOString() : null),
            mockScore: mockScore ?? existing.mockScore ?? null,
            track: existing.track || track,
            school: existing.school || school
        };
        await people.set(phone, updated);
        return { ok: true, existing: true, code: updated.code, position: updated.position, referrals: updated.referrals || 0 };
    }

    let code = newCode();
    while (await codes.get(code)) code = newCode();

    const position = (await people.keys()).length + 1;
    let referredBy = null;
    if (ref && ref !== code) {
        const refPhone = (await codes.get(ref))?.phone;
        const referrer = refPhone && (await people.get(refPhone));
        if (referrer) {
            referredBy = ref;
            await people.set(refPhone, { ...referrer, referrals: (referrer.referrals || 0) + 1 });
        }
    }

    const person = {
        name,
        phone,
        track,
        school,
        code,
        referredBy,
        referrals: 0,
        position,
        founding,
        foundingAt: founding ? new Date().toISOString() : null,
        mockScore,
        source,
        joinedAt: new Date().toISOString()
    };
    await people.set(phone, person);
    await codes.set(code, { phone });
    return { ok: true, existing: false, code, position, referrals: 0 };
}

export async function lookupByCode(code) {
    const c = clean(code, 12).toLowerCase();
    if (!c) return null;
    const phone = (await store('referral-codes').get(c))?.phone;
    if (!phone) return null;
    return store('waitlist').get(phone);
}

export async function waitlistCount() {
    return (await store('waitlist').keys()).length;
}

export async function allSignups() {
    const list = await all('waitlist');
    return list.sort((a, b) => (a.joinedAt < b.joinedAt ? -1 : 1));
}
