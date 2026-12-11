import { Suspense } from 'react';
import AllTools from '@/components/tools/AllTools';
import { getToolsPageData } from '@/components/tools/tools';

export const metadata = {
  title: 'All Tools',
  description: 'Free calculators and converters for finance, health, math and more.',
};

async function ToolsContent({ searchParams }) {
  const { q = '', category = 'all' } = await searchParams;
  const data = await getToolsPageData({ q, category });

  return <AllTools {...data} q={q} active={category} />;
}

export default function ToolsPage({ searchParams }) {
  return (
    <Suspense
      fallback={<div className="flex h-screen items-center justify-center">Loading...</div>}
    >
      <ToolsContent searchParams={searchParams} />
    </Suspense>
  );
}
