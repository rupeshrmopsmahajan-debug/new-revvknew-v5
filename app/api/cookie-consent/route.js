import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const ACTIONS = ['accept_all', 'reject_all', 'custom'];

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip');
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { version, action, preferences } = body ?? {};

  if (
    typeof version !== 'string' ||
    version.length > 20 ||
    !ACTIONS.includes(action) ||
    !preferences ||
    typeof preferences !== 'object'
  ) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
  }

  try {
    const record = await prisma.cookieConsent.create({
      data: {
        version,
        action,
        necessary: true,
        analytics: preferences.analytics === true,
        marketing: preferences.marketing === true,
        ipAddress: getClientIp(request),
        userAgent: request.headers.get('user-agent')?.slice(0, 500) ?? null,
      },
    });

    return NextResponse.json({ success: true, id: record.id }, { status: 201 });
  } catch (error) {
    console.error('Cookie consent save failed:', error);
    return NextResponse.json({ error: 'Could not save' }, { status: 500 });
  }
}
