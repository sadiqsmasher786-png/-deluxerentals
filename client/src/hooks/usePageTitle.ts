import { useEffect } from "react";
import { siteBrand } from "@shared/site-brand";

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} — ${siteBrand.name}`;
  }, [title]);
}
