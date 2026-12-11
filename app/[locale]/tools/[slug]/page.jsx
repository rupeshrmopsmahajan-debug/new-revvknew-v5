import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import ToolDetail from '@/components/tools/ToolDetail';
import { getTool, getRelatedTools } from '@/components/tools/tools';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tool = await getTool(slug);

  if (!tool) return { title: 'Tool not found' };

  return {
    title: tool.name,
    description: tool.info ?? `Free ${tool.name} online.`,
  };
}

async function ToolContent({ params }) {
  const { slug } = await params;
  const tool = await getTool(slug);

  if (!tool) notFound();

  const related = await getRelatedTools(tool.category, tool.slug);

  return <ToolDetail key={slug} tool={{ ...tool, related }} />;
}

export default function ToolDetailPage({ params }) {
  return (
    <Suspense
      fallback={<div className="flex h-screen items-center justify-center">Loading...</div>}
    >
      <ToolContent params={params} />
    </Suspense>
  );
}
