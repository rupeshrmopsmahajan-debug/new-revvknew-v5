/* data holds the calculator (name, info, fields, logic, result ...).
   slug and category have their own columns, so they are not repeated inside data. */

export const toTool = (row) => ({
  ...row.data,
  id: row.id,
  slug: row.slug,
  category: row.category.slug,
  categoryName: row.category.name,
});

// Only what the list and related cards need.
export const toToolSummary = ({ id, slug, category, categoryName, name, info, example }) => ({
  id,
  slug,
  category,
  categoryName,
  name,
  info,
  example,
});

export function toToolData(tool) {
  const { id, slug, category, categoryName, related, ...data } = tool;
  return { slug, data, category: { connect: { slug: category } } };
}
