"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import useAccessibility from "@/hooks/useAccessibility";
import { routing } from "@/i18n/routing";

export default function LocaleGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { languageDisplayList } = useAccessibility();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!pathname) return;
    const [, currentLocale, ...segments] = pathname.split("/");
    const basePathname = segments.join("/");
    if (languageDisplayList.findIndex((i) => i.code === currentLocale) === -1) {
      const newPath = `/${routing.defaultLocale}/${basePathname}`;
      router.replace(newPath);
    }
  }, [pathname, router]);

  return <>{children}</>;
}
