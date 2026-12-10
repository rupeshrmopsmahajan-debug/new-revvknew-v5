import { Suspense } from 'react';
import ToolDetail from '../../../../src/components/tools/ToolDetail';
import { TOOLS, getTool } from '../../../../src/components/tools/tools';

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tool = getTool(slug);
  return { title: tool?.name || 'Tool not found', description: tool?.info };
}

export default async function ToolPage({ params }) {
  const { slug } = await params;
  // key resets the inputs when moving between tools
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ToolDetail key={slug} />
    </Suspense>
  );
}
