'use server';

import { randomUUID } from 'node:crypto';
import { addToWaitlist } from '../lib/waitlist';
import { store } from '../lib/store';
import { SUBJECTS } from '../data/jamb';

export async function joinWaitlistAction(_prev, formData) {
    // Honeypot: real people never fill this hidden field.
    if (formData.get('website')) return { ok: true, code: 'thanks', position: 0, referrals: 0 };

    try {
        return await addToWaitlist({
            name: formData.get('name'),
            phone: formData.get('phone'),
            track: formData.get('track'),
            school: formData.get('school'),
            ref: formData.get('ref'),
            founding: formData.get('founding') === 'yes',
            source: formData.get('source'),
            mockScore: formData.get('mockScore') ? Number(formData.get('mockScore')) : null
        });
    } catch (e) {
        console.error('waitlist error', e);
        return { ok: false, error: 'Something went wrong on our side. Please try again in a moment.' };
    }
}

/** Record an anonymous mock attempt, for measuring how many people take (and retake) the mock. */
export async function recordMockAttemptAction(attempt) {
    try {
        const subject = SUBJECTS[attempt?.subject] ? attempt.subject : null;
        if (!subject) return;
        const total = SUBJECTS[subject].questions.length;
        const correct = Math.max(0, Math.min(total, Math.round(Number(attempt.correct) || 0)));
        await store('mock-attempts').set(randomUUID(), {
            subject,
            correct,
            total,
            percent: Math.round((correct / total) * 100),
            secondsUsed: Math.max(0, Math.round(Number(attempt.secondsUsed) || 0)),
            attemptNumber: Math.max(1, Math.round(Number(attempt.attemptNumber) || 1)),
            device: String(attempt.device || '').slice(0, 40),
            ref: String(attempt.ref || '').slice(0, 12),
            at: new Date().toISOString()
        });
    } catch (e) {
        console.error('mock attempt error', e);
    }
}
