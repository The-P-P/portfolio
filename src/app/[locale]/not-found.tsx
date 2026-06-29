import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";

export default async function NotFound() {
  const t = await getTranslations("projects");

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="font-heading text-6xl font-bold gradient-text">404</h1>
      <p className="mt-4 text-lg text-muted">Page not found</p>
      <div className="mt-8">
        <Button href="/">{t("backToHome")}</Button>
      </div>
    </div>
  );
}
