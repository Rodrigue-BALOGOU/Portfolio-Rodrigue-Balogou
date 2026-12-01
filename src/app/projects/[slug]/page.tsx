import { Suspense } from 'react';
import ProjectDetailClient from './ProjectDetailClient';

export function generateStaticParams() {
  return [
    { slug: 'active-directory' },
    { slug: 'pfsense-architecture' },
    { slug: 'ad-segmented' },
  ];
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectDetailClient slug={slug} />;
}

export default function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050510] flex items-center justify-center text-white/40 font-mono text-sm">
          Loading...
        </div>
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}

