"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/data/projects";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { pageTransition, staggerContainer, staggerItem } from "@/lib/animations";
import { getLocalized } from "@/lib/utils";

interface CaseStudyLayoutProps {
  project: Project;
  prev: Project | null;
  next: Project | null;
}

export function CaseStudyLayout({ project, prev, next }: CaseStudyLayoutProps) {
  const t = useTranslations("projects");
  const locale = useLocale();

  return (
    <motion.article
      className="mx-auto max-w-4xl px-6 pt-28 pb-16"
      {...pageTransition}
    >
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft size={16} />
        {t("backToHome")}
      </Link>

      <div className="relative mb-8 h-64 overflow-hidden rounded-2xl sm:h-80">
        <Image
          src={project.image}
          alt={getLocalized(project.title, locale)}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute right-0 bottom-0 left-0 p-8">
          <div className="mb-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            {getLocalized(project.title, locale)}
          </h1>
        </div>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-10"
      >
        <motion.section variants={staggerItem}>
          <h2 className="mb-4 font-heading text-2xl font-semibold gradient-text">
            {t("context")}
          </h2>
          <GlassCard>
            <p className="text-muted leading-relaxed">
              {getLocalized(project.context, locale)}
            </p>
          </GlassCard>
        </motion.section>

        <motion.section variants={staggerItem}>
          <h2 className="mb-4 font-heading text-2xl font-semibold gradient-text">
            {t("approach")}
          </h2>
          <GlassCard>
            <p className="text-muted leading-relaxed">
              {getLocalized(project.approach, locale)}
            </p>
          </GlassCard>
        </motion.section>

        <motion.section variants={staggerItem}>
          <h2 className="mb-4 font-heading text-2xl font-semibold gradient-text">
            {t("results")}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.results.map((result, i) => (
              <GlassCard key={i} hover>
                <p className="text-sm font-medium text-foreground">
                  {getLocalized(result, locale)}
                </p>
              </GlassCard>
            ))}
          </div>
        </motion.section>

        <motion.section variants={staggerItem}>
          <h2 className="mb-4 font-heading text-2xl font-semibold gradient-text">
            {t("gallery")}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {project.gallery.map((img, i) => (
              <div
                key={i}
                className="relative aspect-video overflow-hidden rounded-xl"
              >
                <Image
                  src={img}
                  alt={`${getLocalized(project.title, locale)} - ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section variants={staggerItem}>
          <h2 className="mb-4 font-heading text-2xl font-semibold gradient-text">
            {t("links")}
          </h2>
          <div className="flex flex-wrap gap-4">
            {project.links.map((link) => (
              <Button
                key={link.label}
                variant="secondary"
                href={link.url}
                external
              >
                <ExternalLink size={16} />
                {link.label}
              </Button>
            ))}
          </div>
        </motion.section>
      </motion.div>

      <nav className="mt-12 flex items-center justify-between border-t border-white/10 pt-8">
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="group flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-1"
            />
            <span>
              <span className="block text-xs">{t("previous")}</span>
              <span className="font-medium text-foreground">
                {getLocalized(prev.title, locale)}
              </span>
            </span>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="group flex items-center gap-2 text-right text-sm text-muted transition-colors hover:text-foreground"
          >
            <span>
              <span className="block text-xs">{t("next")}</span>
              <span className="font-medium text-foreground">
                {getLocalized(next.title, locale)}
              </span>
            </span>
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </motion.article>
  );
}
