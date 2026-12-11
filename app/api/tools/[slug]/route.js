import { prisma } from '../../../../src/lib/prisma';
import { fail, handleError, ok, readJson, requireAdmin } from '../../../../src/lib/api';
import { toTool, toToolData, toToolSummary } from '../../../../src/lib/tool-mapper';
import { validateTool } from '../../../../src/lib/tool-validation';

// GET /api/tools/emi-calculator  (includes up to 3 related tools)
export async function GET(_request, { params }) {
  const { slug } = await params;
  try {
    const row = await prisma.tool.findUnique({ where: { slug }, include: { category: true } });
    if (!row) return fail('Tool not found', 404);

    const related = await prisma.tool.findMany({
      where: { categoryId: row.categoryId, id: { not: row.id } },
      include: { category: true },
      orderBy: { id: 'asc' },
      take: 3,
    });

    return ok({ ...toTool(row), related: related.map(toTool).map(toToolSummary) });
  } catch (error) {
    return handleError(error);
  }
}

// PATCH /api/tools/emi-calculator  (admin, send only what changes)
export async function PATCH(request, { params }) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const { slug } = await params;
  const body = await readJson(request);
  if (!body) return fail('Send a JSON object');

  try {
    const current = await prisma.tool.findUnique({ where: { slug }, include: { category: true } });
    if (!current) return fail('Tool not found', 404);

    const next = { ...toTool(current), ...body };
    const errors = validateTool(next);
    if (errors.length) return fail('Validation failed', 422, errors);

    const found = await prisma.toolCategory.findUnique({ where: { slug: next.category } });
    if (!found) return fail('Category not found', 422);

    const row = await prisma.tool.update({
      where: { slug },
      data: toToolData(next),
      include: { category: true },
    });
    return ok(toTool(row));
  } catch (error) {
    return handleError(error);
  }
}

// DELETE /api/tools/emi-calculator  (admin)
export async function DELETE(request, { params }) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const { slug } = await params;
  try {
    await prisma.tool.delete({ where: { slug } });
    return ok({ slug });
  } catch (error) {
    return handleError(error);
  }
}
