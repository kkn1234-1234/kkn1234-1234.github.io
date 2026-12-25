"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/content/site";
import { Monogram } from "./monogram";

/** Reports which section of the home page crosses the upper third of the screen. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    for (const id of ["top", ...navigation.map((item) => item.id)]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? active : null;
}

/** True while the hero, which has its own resume button, is still on screen. */
function useHeroVisible(enabled: boolean) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!enabled || !hero) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "-64px 0px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [enabled]);

  return enabled && visible;
}

/**
 * Going back to a URL with a hash scrolls to that section instead of the place
 * the reader left. Dropping the hash as they follow a link out avoids the jump.
 */
function useKeepReadingPosition() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || !location.hash) return;
      const link = (event.target as Element).closest?.("a");
      if (!link || link.target || link.origin !== location.origin || link.pathname === location.pathname) return;
      history.replaceState(history.state, "", location.pathname);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
}

function ResumeLink({ shown }: { shown: boolean }) {
  return (
    <div className="resume-slot" data-open={shown || undefined}>
      <a href={site.resume} target="_blank" rel="noopener" className="button button-quiet min-h-11! px-4! py-2!">
        Resume
      </a>
    </div>
  );
}

export function SiteHeader() {
  useKeepReadingPosition();
  const pathname = usePathname();
  const active = useActiveSection(pathname === "/");
  const showResume = !useHeroVisible(pathname === "/");
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  return (
    <header
      data-tone="night"
      className="sticky top-0 z-20 border-b border-line [background:color-mix(in_srgb,#0a1022_92%,transparent)]! backdrop-blur-md"
    >
      <a href="#main" className="button button-primary absolute top-2 left-4 z-10 -translate-y-20 focus:translate-y-0">
        Skip to content
      </a>
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex min-h-11 items-center gap-3 font-semibold">
          <Monogram className="h-5 w-auto" />
          <span className="max-sm:sr-only sm:border-l sm:border-line-strong sm:pl-3">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              className="nav-link"
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <ResumeLink shown={showResume} />
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <ResumeLink shown={showResume} />
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => menu.current?.showModal()}
            className="-mr-2 grid size-11 cursor-pointer place-items-center"
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* A native dialog brings focus trapping, Escape and an inert page. */}
      <dialog
        ref={menu}
        aria-label="Menu"
        data-tone="night"
        className="m-0 size-full max-h-none max-w-none backdrop:bg-transparent"
      >
        <div className="shell flex min-h-full flex-col pb-8">
          <div className="flex h-16 items-center justify-between">
            <Monogram className="h-5 w-auto" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="-mr-2 grid size-11 cursor-pointer place-items-center"
            >
              <X aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="my-auto flex flex-col py-6">
            {navigation.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={close}
                className="title-lg border-b border-line py-3.5"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
            <a className="link py-2" href={site.resume} target="_blank" rel="noopener">
              Resume
            </a>
            <a className="link py-2" href={`mailto:${site.email}`}>
              Email
            </a>
            <a className="link py-2" href={site.linkedin}>
              LinkedIn
            </a>
            <a className="link py-2" href={site.github}>
              GitHub
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
