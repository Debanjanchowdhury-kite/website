import { NextResponse } from 'next/server';

export const runtime = 'edge';

type Lead = {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  brief?: string;
  company_website?: string;
};

export async function POST(request: Request) {
  let body: Lead;
  try {
    body = (await request.json()) as Lead;
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  if (body.company_website) {
    return NextResponse.json({ ok: true });
  }

  if (!body.name || !body.email || !body.company || !body.brief) {
    return NextResponse.json({ ok: false, error: 'missing_fields' }, { status: 422 });
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body.email)) {
    return NextResponse.json({ ok: false, error: 'invalid_email' }, { status: 422 });
  }

  return NextResponse.json({ ok: true });
}
