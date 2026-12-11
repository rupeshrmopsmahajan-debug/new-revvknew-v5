import ToolDetail from '../../../../src/components/tools/ToolDetail';
import { prisma } from '../../../../src/lib/prisma';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const row = await prisma.tool.findUnique({ where: { slug } });
  return { title: row?.data.name || 'Tool not found', description: row?.data.info };
}

export default async function ToolPage({ params }) {
  const { slug } = await params;
  // key resets the inputs and data when moving between tools
  return <ToolDetail key={slug} slug={slug} />;
}
