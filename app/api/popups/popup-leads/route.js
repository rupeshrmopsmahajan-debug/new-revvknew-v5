import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const { popupId, workEmail, jobTitle } = await request.json();

    if (!popupId || !workEmail || !jobTitle) {
      return NextResponse.json(
        { error: 'popupId, workEmail and jobTitle are required' },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(workEmail)) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    const lead = await prisma.popupLead.create({
      data: {
        popupId,
        workEmail: workEmail.trim().toLowerCase(),
        jobTitle: jobTitle.trim(),
      },
    });

    return NextResponse.json(lead, { status: 201 });
  } catch (err) {
    if (err.code === 'P2002') {
      return NextResponse.json({ error: 'Already submitted' }, { status: 409 });
    }
    if (err.code === 'P2003') {
      return NextResponse.json({ error: 'Popup not found' }, { status: 404 });
    }
    console.error('POST /api/popup-leads', err);
    return NextResponse.json({ error: 'Failed to save lead' }, { status: 500 });
  }
}