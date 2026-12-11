import { prisma } from '../../lib/prisma';
import { categoryLabel } from './tool-meta';

// DB row -> flat object the components use
function flatten(row) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    categoryName: categoryLabel(row.category),
    ...row.data, // info, note, example, image, fields, logic, result
  };
}

export async function getToolsPageData({ q = '', category = 'all' }) {
  const search = q.trim()
    ? { OR: [{ name: { contains: q.trim() } }, { slug: { contains: q.trim() } }] }
    : {};

  const [rows, grouped, total] = await Promise.all([
    prisma.tool.findMany({
      where: { ...search, ...(category !== 'all' ? { category } : {}) },
      orderBy: [{ category: 'asc' }, { name: 'asc' }],
    }),
    // sidebar counts follow the search text, not the selected category
    prisma.tool.groupBy({
      by: ['category'],
      where: search,
      _count: { _all: true },
      orderBy: { category: 'asc' },
    }),
    prisma.tool.count(),
  ]);

  return {
    tools: rows.map(flatten),
    categories: grouped.map((g) => ({
      slug: g.category,
      name: categoryLabel(g.category),
      count: g._count._all,
    })),
    total,
  };
}

export async function getTool(slug) {
  const row = await prisma.tool.findUnique({ where: { slug } });
  return row ? flatten(row) : null;
}

export async function getRelatedTools(category, excludeSlug) {
  const rows = await prisma.tool.findMany({
    where: { category, slug: { not: excludeSlug } },
    orderBy: { name: 'asc' },
    take: 3,
  });
  return rows.map(flatten);
}
