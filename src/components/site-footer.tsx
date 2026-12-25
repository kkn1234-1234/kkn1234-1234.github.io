import Link from "next/link";
import { navigation, site } from "@/content/site";
import { Monogram } from "./monogram";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-6 py-10 text-[0.9375rem] text-muted">
        <p className="flex items-center gap-3 text-ink">
          <Monogram className="h-[1.125rem] w-auto" />
          <span className="border-l border-line-strong pl-3">{site.name}</span>
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
          {navigation.map((item) => (
            <Link key={item.id} href={`/#${item.id}`} className="py-2 hover:text-ink">
              {item.label}
            </Link>
          ))}
          <a href={site.linkedin} className="py-2 hover:text-ink">
            LinkedIn
          </a>
          <a href={site.github} className="py-2 hover:text-ink">
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
