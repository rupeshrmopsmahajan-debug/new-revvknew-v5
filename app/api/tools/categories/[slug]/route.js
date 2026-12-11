import { prisma } from '../../../../src/lib/prisma';
import { fail, handleError, ok, readJson, requireAdmin } from '../../../../src/lib/api';

// PATCH /api/categories/finance  (admin)  { "name": "Money" }
export async function PATCH(request, { params }) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const { slug } = await params;
  const body = await readJson(request);
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  if (!name) return fail('name is required', 422);

  try {
    return ok(await prisma.toolCategory.update({ where: { slug }, data: { name } }));
  } catch (error) {
    return handleError(error);
  }
}

// DELETE /api/categories/finance  (admin, only when it has no tools)
export async function DELETE(request, { params }) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const { slug } = await params;
  try {
    const count = await prisma.tool.count({ where: { category: { slug } } });
    if (count) return fail(`Move or delete its ${count} tool(s) first`, 409);

    await prisma.toolCategory.delete({ where: { slug } });
    return ok({ slug });
  } catch (error) {
    return handleError(error);
  }
}
