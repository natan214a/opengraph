import { NextResponse } from 'next/server';
import { z } from 'zod';
// TODO: implementar rateLimit real (IP-based) - placeholder

const LeadSchema = z.object({
  name: z.string().min(1),
  email: z.string().email()
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = LeadSchema.parse(body);

    // TODO: integrar com CRM / Google Sheets via webhook; usar NEXT_PUBLIC_API_KEY

    return NextResponse.json({ ok: true, message: 'Lead recebido' }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ ok: false, error: err instanceof Error ? err.message : 'invalid' }, { status: 422 });
  }
}
