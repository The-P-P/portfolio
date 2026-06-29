"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { staggerContainer, staggerItem } from "@/lib/animations";

export function About() {
  const t = useTranslations("about");
  const locale = useLocale();
  const bio = profile.bio[locale as "pt" | "en"];

  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionTitle title={t("title")} subtitle={t("subtitle")} />

        <GlassCard gradientBorder className="flex flex-col items-center gap-8 sm:flex-row">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-cyan via-accent-purple to-accent-magenta text-4xl font-bold text-white shadow-lg shadow-purple-500/30"
          >
            {profile.initials}
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-4"
          >
            {bio.map((paragraph, i) => (
              <motion.p
                key={i}
                variants={staggerItem}
                className="text-muted leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>
        </GlassCard>
      </div>
    </section>
  );
}
