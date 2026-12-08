import { isAdmin, toCsv } from '../../../lib/admin';
import { allSignups } from '../../../lib/waitlist';
import { all } from '../../../lib/store';

export const dynamic = 'force-dynamic';

export async function GET(request) {
    const url = new URL(request.url);
    if (!isAdmin(url.searchParams.get('key'))) return new Response('Not found', { status: 404 });

    const type = url.searchParams.get('type') === 'mocks' ? 'mocks' : 'waitlist';
    const csv =
        type === 'mocks'
            ? toCsv(await all('mock-attempts'), ['at', 'subject', 'correct', 'total', 'percent', 'secondsUsed', 'attemptNumber', 'device', 'ref'])
            : toCsv(await allSignups(), ['joinedAt', 'position', 'name', 'phone', 'track', 'school', 'code', 'referredBy', 'referrals', 'founding', 'foundingAt', 'mockScore', 'source']);

    return new Response(csv, {
        headers: {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': `attachment; filename="akada-${type}-${new Date().toISOString().slice(0, 10)}.csv"`,
            'Cache-Control': 'no-store'
        }
    });
}
