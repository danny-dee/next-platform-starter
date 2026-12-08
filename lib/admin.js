import 'server-only';
import { timingSafeEqual } from 'node:crypto';

/** True only when ADMIN_KEY is set and the given key matches it. */
export function isAdmin(key) {
    const expected = process.env.ADMIN_KEY || '';
    if (expected.length < 12 || typeof key !== 'string') return false;
    const a = Buffer.from(key);
    const b = Buffer.from(expected);
    return a.length === b.length && timingSafeEqual(a, b);
}

export function toCsv(rows, columns) {
    const esc = (v) => {
        const s = v === null || v === undefined ? '' : String(v);
        // Neutralise spreadsheet formulas and quote everything.
        const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
        return `"${safe.replace(/"/g, '""')}"`;
    };
    return [columns.join(','), ...rows.map((r) => columns.map((c) => esc(r[c])).join(','))].join('\n');
}
