import 'server-only';
import { getStore } from '@netlify/blobs';
import { promises as fs } from 'node:fs';
import path from 'node:path';

/*
 * Data lives in Netlify Blobs when deployed on Netlify (no setup needed).
 * Outside Netlify (plain `next dev`), it falls back to JSON files in ./.data
 * so the site can be tried locally.
 */

const DEV_DIR = path.join(process.cwd(), '.data');

function fileStore(name) {
    const dir = path.join(DEV_DIR, name);
    const file = (key) => path.join(dir, encodeURIComponent(key) + '.json');
    return {
        async get(key) {
            try {
                return JSON.parse(await fs.readFile(file(key), 'utf8'));
            } catch {
                return null;
            }
        },
        async set(key, value) {
            await fs.mkdir(dir, { recursive: true });
            await fs.writeFile(file(key), JSON.stringify(value));
        },
        async keys() {
            try {
                return (await fs.readdir(dir)).map((f) => decodeURIComponent(f.replace(/\.json$/, '')));
            } catch {
                return [];
            }
        }
    };
}

function blobStore(name) {
    const s = getStore({ name, consistency: 'strong' });
    return {
        get: (key) => s.get(key, { type: 'json' }),
        set: (key, value) => s.setJSON(key, value),
        async keys() {
            const out = [];
            for await (const page of s.list({ paginate: true })) {
                for (const b of page.blobs) out.push(b.key);
            }
            return out;
        }
    };
}

const onNetlify = Boolean(process.env.NETLIFY || process.env.NETLIFY_BLOBS_CONTEXT || process.env.NETLIFY_LOCAL);

export function store(name) {
    if (onNetlify) return blobStore(name);
    return fileStore(name);
}

export async function all(name) {
    const s = store(name);
    const keys = await s.keys();
    const items = await Promise.all(keys.map((k) => s.get(k)));
    return items.filter(Boolean);
}
