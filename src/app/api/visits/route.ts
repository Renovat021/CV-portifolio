import { promises as fs } from "fs";
import path from "path";

const visitsFile = path.join(process.cwd(), "data", "visits.json");

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function ensureVisitsFile() {
    await fs.mkdir(path.dirname(visitsFile), { recursive: true });

    try {
        await fs.access(visitsFile);
    } catch {
        await fs.writeFile(visitsFile, JSON.stringify({ count: 0 }, null, 2), "utf8");
    }
}

async function readCount() {
    await ensureVisitsFile();
    const raw = await fs.readFile(visitsFile, "utf8");
    const parsed = JSON.parse(raw) as { count?: number };
    return Number.isFinite(parsed.count) ? parsed.count ?? 0 : 0;
}

async function writeCount(count: number) {
    await fs.writeFile(visitsFile, JSON.stringify({ count }, null, 2), "utf8");
}

export async function GET() {
    const count = await readCount();
    return Response.json({ count });
}

export async function POST() {
    const current = await readCount();
    const next = current + 1;
    await writeCount(next);
    return Response.json({ count: next });
}
