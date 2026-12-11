import { prisma } from '../../../src/lib/prisma';
import { fail, handleError, ok, readJson, requireAdmin } from '../../../src/lib/api';
import { isSlug } from '../../../src/lib/tool-validation';

// GET /api/categories
export async function GET() {
  try {
    const rows = await prisma.toolCategory.findMany({
      orderBy: { id: 'asc' },
      include: { _count: { select: { tools: true } } },
    });
    return ok(rows.map(({ slug, name, _count }) => ({ slug, name, count: _count.tools })));
  } catch (error) {
    return handleError(error);
  }
}

// POST /api/categories  (admin)  { "slug": "travel", "name": "Travel" }
export async function POST(request) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const body = await readJson(request);
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  if (!isSlug(body?.slug) || !name) return fail('slug and name are required', 422);

  try {
    return ok(await prisma.toolCategory.create({ data: { slug: body.slug, name } }), 201);
  } catch (error) {
    return handleError(error);
  }
}
