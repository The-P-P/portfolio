"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { getLocalized } from "@/lib/utils";

const socialLinks = [
  { icon: GitHubIcon, href: profile.github, label: "GitHub" },
  { icon: LinkedInIcon, href: profile.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
      <div className="mesh-gradient" aria-hidden="true" />

      <motion.div
        className="relative z-10 mx-auto max-w-4xl text-center"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <motion.p
          variants={staggerItem}
          className="mb-4 text-lg text-muted"
        >
          {t("greeting")}
        </motion.p>

        <motion.h1
          variants={staggerItem}
          className="font-heading text-5xl font-bold tracking-tight sm:text-7xl"
        >
          <span className="gradient-text">{profile.name}</span>
        </motion.h1>

        <motion.p
          variants={staggerItem}
          className="mt-4 text-2xl font-medium text-foreground sm:text-3xl"
        >
          {getLocalized(profile.title, locale)}
        </motion.p>

        <motion.p
          variants={staggerItem}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          variants={staggerItem}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href="#projects">{t("viewProjects")}</Button>
          <Button variant="secondary" href="/resume.pdf" download>
            <Download size={18} />
            {t("downloadResume")}
          </Button>
        </motion.div>

        <motion.div
          variants={staggerItem}
          className="mt-10 flex items-center justify-center gap-6"
        >
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel={label !== "Email" ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="text-muted transition-colors hover:text-accent-cyan"
              whileHover={{ scale: 1.2, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Icon size={24} />
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          variants={staggerItem}
          className="mt-16"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <a href="#about" aria-label="Scroll down">
            <ArrowDown className="mx-auto text-muted" size={24} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
