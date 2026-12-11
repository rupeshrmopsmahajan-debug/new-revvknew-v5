import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const SIZES = ['SMALL', 'MEDIUM', 'LARGE'];

// GET /api/popups → only active popups inside their schedule window
export async function GET() {
  const now = new Date();

  const popups = await prisma.popup.findMany({
    where: {
      isActive: true,
      AND: [
        { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
        { OR: [{ endsAt: null }, { endsAt: { gte: now } }] },
      ],
    },
    orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    select: {
      id: true,
      title: true,
      description: true,
      imageUrl: true,
      redirectUrl: true,
      size: true,
      hasForm: true,
    },
  });

  return NextResponse.json(popups);
}

// POST /api/popups → accepts one object OR an array
export async function POST(request) {
  try {
    const body = await request.json();
    const items = Array.isArray(body) ? body : [body];

    for (const [i, p] of items.entries()) {
      if (!p?.title || !p?.description) {
        return NextResponse.json(
          { error: `Item ${i}: title and description are required` },
          { status: 400 }
        );
      }
      if (p.size && !SIZES.includes(p.size)) {
        return NextResponse.json(
          { error: `Item ${i}: size must be ${SIZES.join(' | ')}` },
          { status: 400 }
        );
      }
    }

    const created = await prisma.$transaction(
      items.map((p) =>
        prisma.popup.create({
          data: {
            title: p.title,
            description: p.description,
            imageUrl: p.imageUrl ?? null,
            redirectUrl: p.redirectUrl ?? null,
            size: p.size ?? 'SMALL',
            hasForm: p.hasForm ?? false,
            isActive: p.isActive ?? true,
            startsAt: p.startsAt ? new Date(p.startsAt) : null,
            endsAt: p.endsAt ? new Date(p.endsAt) : null,
          },
        })
      )
    );

    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error('POST /api/popups', err);
    return NextResponse.json({ error: 'Failed to create popup' }, { status: 500 });
  }
}