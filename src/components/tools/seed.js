import { prisma } from '../src/lib/prisma';
import { toToolData } from '../src/lib/tool-mapper';
import { validateTool } from '../src/lib/tool-validation';
import { CATEGORIES, TOOLS } from './tools-data';

// Safe to run again: existing rows are left as they are, so admin edits are kept.
async function main() {
  for (const category of CATEGORIES) {
    await prisma.toolCategory.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    });
  }

  for (const tool of TOOLS) {
    const errors = validateTool(tool);
    if (errors.length) throw new Error(`${tool.slug}: ${errors.join('; ')}`);

    await prisma.tool.upsert({
      where: { slug: tool.slug },
      update: {},
      create: toToolData(tool),
    });
  }

  console.log(`Seeded ${CATEGORIES.length} categories and ${TOOLS.length} tools`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
