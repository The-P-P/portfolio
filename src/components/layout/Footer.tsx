"use client";

import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { profile } from "@/data/profile";
import { LanguageToggle } from "@/components/ui/LanguageToggle";

const socialLinks = [
  { icon: GitHubIcon, href: profile.github, label: "GitHub" },
  { icon: LinkedInIcon, href: profile.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <p className="text-sm text-muted">
          © {year} {profile.name}. {t("rights")}
        </p>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel={label !== "Email" ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="text-muted transition-colors duration-300 hover:text-accent-cyan"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
          <LanguageToggle />
        </div>
      </div>
    </footer>
  );
}
