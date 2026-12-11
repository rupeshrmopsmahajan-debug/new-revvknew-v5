import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const TYPES = ['VIEW', 'CLICK', 'CLOSE'];

export async function POST(request) {
  try {
    const { popupId, type, visitorId } = await request.json();

    if (!popupId || !TYPES.includes(type)) {
      return NextResponse.json(
        { error: `popupId required, type must be ${TYPES.join(' | ')}` },
        { status: 400 }
      );
    }

    const event = await prisma.popupEvent.create({
      data: { popupId, type, visitorId: visitorId ?? null },
    });

    return NextResponse.json(event, { status: 201 });
  } catch (err) {
    if (err.code === 'P2003') {
      return NextResponse.json({ error: 'Popup not found' }, { status: 404 });
    }
    console.error('POST /api/popup-events', err);
    return NextResponse.json({ error: 'Failed to save event' }, { status: 500 });
  }
}