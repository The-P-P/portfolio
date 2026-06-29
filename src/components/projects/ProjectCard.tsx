"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/data/projects";
import { GlassCard } from "@/components/ui/GlassCard";
import { scaleOnHover } from "@/lib/animations";
import { getLocalized } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  viewCaseLabel: string;
}

export function ProjectCard({ project, viewCaseLabel }: ProjectCardProps) {
  const locale = useLocale();

  return (
    <Link href={`/projects/${project.slug}`}>
      <motion.div {...scaleOnHover}>
        <GlassCard hover className="group h-full overflow-hidden p-0">
          <div className="relative h-48 overflow-hidden">
            <Image
              src={project.image}
              alt={getLocalized(project.title, locale)}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          <div className="p-6">
            <div className="mb-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-accent-cyan"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="font-heading text-xl font-semibold text-foreground">
              {getLocalized(project.title, locale)}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm text-muted">
              {getLocalized(project.summary, locale)}
            </p>

            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-purple transition-colors group-hover:text-accent-cyan">
              {viewCaseLabel}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </GlassCard>
      </motion.div>
    </Link>
  );
}
