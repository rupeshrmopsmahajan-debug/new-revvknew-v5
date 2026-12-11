import { prisma } from '../../../src/lib/prisma';
import { fail, handleError, ok, readJson, requireAdmin } from '../../../src/lib/api';
import { toTool, toToolData, toToolSummary } from '../../../src/lib/tool-mapper';
import { validateTool } from '../../../src/lib/tool-validation';

// GET /api/tools?category=finance&q=loan
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const q = searchParams.get('q')?.trim().toLowerCase();

    const rows = await prisma.tool.findMany({
      where: category && category !== 'all' ? { category: { slug: category } } : {},
      include: { category: true },
      orderBy: [{ categoryId: 'asc' }, { id: 'asc' }],
    });
    const tools = rows
      .map(toTool)
      .filter((t) => !q || `${t.name} ${t.info} ${t.example || ''}`.toLowerCase().includes(q));

    return ok(tools.map(toToolSummary));
  } catch (error) {
    return handleError(error);
  }
}

// POST /api/tools  (admin)
export async function POST(request) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const body = await readJson(request);
  if (!body) return fail('Send a JSON object');

  const errors = validateTool(body);
  if (errors.length) return fail('Validation failed', 422, errors);

  try {
    const found = await prisma.toolCategory.findUnique({ where: { slug: body.category } });
    if (!found) return fail('Category not found', 422);

    const row = await prisma.tool.create({ data: toToolData(body), include: { category: true } });
    return ok(toTool(row), 201);
  } catch (error) {
    return handleError(error);
  }
}
