import { NextResponse } from 'next/server';
import slugify from 'slugify';
import { prisma } from '@/lib/prisma';

const toSlug = (text) => slugify(text, { lower: true, strict: true, trim: true });

// GET /api/tools
// GET /api/tools?category=marketing
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    const tools = await prisma.tool.findMany({
      where: category ? { category: toSlug(category) } : {},
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, count: tools.length, data: tools });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, message: 'Failed to fetch tools' }, { status: 500 });
  }
}

// POST /api/tools
export async function POST(request) {
  try {
    const { name, category, data } = await request.json();

    if (!name || !category || !data) {
      return NextResponse.json(
        { success: false, message: 'name, category and data are required' },
        { status: 400 },
      );
    }

    const slug = toSlug(name);

    if (!slug) {
      return NextResponse.json(
        { success: false, message: 'Invalid name, could not generate slug' },
        { status: 400 },
      );
    }

    // If slug already exists, do not upload
    const existing = await prisma.tool.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json(
        { success: false, message: `Tool already exists with slug "${slug}"` },
        { status: 409 },
      );
    }

    const tool = await prisma.tool.create({
      data: {
        name,
        slug,
        category: toSlug(category),
        data,
      },
    });

    return NextResponse.json({ success: true, data: tool }, { status: 201 });
  } catch (error) {
    // Safety net: two requests at the same moment can both pass the check above,
    // the database unique constraint still blocks the second one
    if (error.code === 'P2002') {
      return NextResponse.json(
        { success: false, message: 'Tool with this slug already exists' },
        { status: 409 },
      );
    }
    console.error(error);
    return NextResponse.json({ success: false, message: 'Failed to create tool' }, { status: 500 });
  }
}
