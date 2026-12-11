import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(_req, { params }) {
  const { id } = await params;
  const popup = await prisma.popup.findUnique({
    where: { id },
    include: { _count: { select: { events: true, leads: true } } },
  });
  if (!popup) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(popup);
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const popup = await prisma.popup.update({ where: { id }, data: body });
    return NextResponse.json(popup);
  } catch (err) {
    if (err.code === 'P2025') {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}

export async function DELETE(_req, { params }) {
  try {
    const { id } = await params;
    await prisma.popup.delete({ where: { id } }); // events + leads cascade
    return NextResponse.json({ success: true });
  } catch (err) {
    if (err.code === 'P2025') {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}