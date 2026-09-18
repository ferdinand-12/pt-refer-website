import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectDetailView from "@/components/ProjectDetailView";
import { allProjects, getProjectBySlug, getRawProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug, "id");
  if (!project) return {};
  return {
    title: `${project.title} — Pt.ReFer`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getRawProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <ProjectDetailView slug={slug} />
      <Footer />
    </>
  );
}
