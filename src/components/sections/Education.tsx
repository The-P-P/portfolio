"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { getLocalized } from "@/lib/utils";

export function Education() {
  const t = useTranslations("education");
  const locale = useLocale();

  return (
    <section id="education" className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionTitle title={t("title")} subtitle={t("subtitle")} />

        <motion.div
          className="relative space-y-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
        >
          <div
            className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-accent-cyan via-accent-purple to-accent-magenta"
            aria-hidden="true"
          />

          {education.map((item) => (
            <motion.div key={item.id} variants={staggerItem} className="relative pl-16">
              <div className="absolute left-3 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple shadow-lg shadow-purple-500/30">
                <GraduationCap size={14} className="text-white" />
              </div>

              <GlassCard hover>
                <div className="mb-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {getLocalized(item.degree, locale)}
                  </h3>
                  <span className="text-sm text-accent-cyan">{item.period}</span>
                </div>
                <p className="mb-2 text-sm font-medium text-accent-purple">
                  {getLocalized(item.institution, locale)}
                </p>
                <p className="text-sm text-muted leading-relaxed">
                  {getLocalized(item.description, locale)}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
