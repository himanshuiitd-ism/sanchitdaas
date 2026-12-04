"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface SectionLink {
  id: string;
  label: string;
}

const sectionsByPath: Record<string, SectionLink[]> = {
  "/": [
    { id: "about", label: "About" },
    { id: "research", label: "Research & publications" },
    { id: "contact", label: "Contact" },
  ],
  "/conferences": [
    { id: "conference-details", label: "Conference chronicle" },
    { id: "conference-list", label: "Select a conference" },
    { id: "selected-conference", label: "Selected conference" },
  ],
  "/research-fellow": [
    { id: "fellowship-overview", label: "Fellowship overview" },
    { id: "fellowship-context", label: "Origins & context" },
    { id: "fellowship-project", label: "Research project" },
    { id: "fellowship-reflections", label: "Impact & reflections" },
  ],
  "/hydrodynamic-stability": [
    { id: "course-overview", label: "Course overview" },
    { id: "course-context", label: "Course context & scope" },
    { id: "course-contribution", label: "Fluid dynamics & stability" },
    { id: "academic-relevance", label: "Academic relevance" },
  ],
  "/beyond-research": [
    { id: "books", label: "Explore the books" },
    { id: "selected-book", label: "Selected book" },
  ],
};

const pages = [
  { href: "/", label: "Home" },
  { href: "/conferences", label: "Conferences" },
  { href: "/research-fellow", label: "Research Fellow" },
  { href: "/hydrodynamic-stability", label: "Hydrodynamic Stability" },
  { href: "/beyond-research", label: "Beyond Research" },
];

export default function MobileSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const sections = sectionsByPath[pathname] ?? [];

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-site-sidebar"
        aria-label={isOpen ? "Close page contents" : "Open page contents"}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/20 bg-neutral-950 px-4 py-3 text-xs font-semibold text-white shadow-xl transition hover:bg-neutral-800"
      >
        <span aria-hidden="true">☰</span>
        <span>Contents</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-60">
          <button
            type="button"
            aria-label="Close page contents"
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-black/60 backdrop-blur-sm"
          />
          <aside
            id="mobile-site-sidebar"
            role="dialog"
            aria-modal="true"
            aria-label="Page contents and site navigation"
            className="absolute inset-y-0 left-0 flex w-[min(84vw,22rem)] flex-col overflow-y-auto bg-white px-6 pb-8 pt-6 text-neutral-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-neutral-200 pb-5">
              <span className="font-display text-xl font-semibold">Page contents</span>
              <button
                type="button"
                aria-label="Close page contents"
                onClick={() => setIsOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-lg transition hover:bg-neutral-200"
              >
                ×
              </button>
            </div>

            {sections.length > 0 && (
              <nav aria-label="On this page" className="mt-6">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                  Sections
                </p>
                <div className="flex flex-col">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={() => setIsOpen(false)}
                      className="border-b border-neutral-100 py-3 text-sm font-medium text-neutral-700 transition hover:text-black"
                    >
                      {section.label}
                    </a>
                  ))}
                </div>
              </nav>
            )}

            <nav aria-label="Explore other pages" className="mt-7 border-t border-neutral-200 pt-6">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                Explore
              </p>
              <div className="flex flex-col gap-3 text-sm text-neutral-600">
                {pages.map((page) => (
                  <Link
                    key={page.href}
                    href={page.href}
                    aria-current={pathname === page.href ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={pathname === page.href ? "font-semibold text-neutral-950" : "hover:text-black"}
                  >
                    {page.label}
                  </Link>
                ))}
              </div>
            </nav>
          </aside>
        </div>
      )}
    </div>
  );
}