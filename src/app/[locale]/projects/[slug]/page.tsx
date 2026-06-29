import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import {
  getProjectBySlug,
  getAdjacentProjects,
  projects,
} from "@/data/projects";
import { CaseStudyLayout } from "@/components/projects/CaseStudyLayout";
import { getLocalized } from "@/lib/utils";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return projects.flatMap((project) =>
    ["pt", "en"].map((locale) => ({
      locale,
      slug: project.slug,
    }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  const title = getLocalized(project.title, locale);
  const description = getLocalized(project.summary, locale);

  return {
    title: `${title} | Portfolio`,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      locale: locale === "pt" ? "pt_BR" : "en_US",
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return <CaseStudyLayout project={project} prev={prev} next={next} />;
}
