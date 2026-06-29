export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(" ");
}

export function getLocalized<T extends { pt: string; en: string }>(
  item: T,
  locale: string
): string {
  return locale === "en" ? item.en : item.pt;
}
