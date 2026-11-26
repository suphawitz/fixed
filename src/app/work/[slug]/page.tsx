import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, type Project } from "@/lib/data/projects";
import WorkDetailContent from "@/components/work/work-detail-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  return {
    title: `Fixed™ — ${project?.title ?? "Work"}`,
    description: project?.description,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();
  return <WorkDetailContent project={project as Project} />;
}
