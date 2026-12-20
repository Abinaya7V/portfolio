"use client";

import { Mail, Phone } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  const { contact, navLinks } = SITE_CONTENT;
  const hasPhone = contact.phone.trim().length > 0;

  return (
    <footer className="bg-page section-y pb-8 text-ink">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Top Row: Menu + Social Squares */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-muted">
              {contact.footer.menuLabel}
            </p>
            <nav aria-label="Footer">
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="text-[13px] font-semibold uppercase tracking-wide text-ink hover:text-slate transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <GithubIcon className="h-4 w-4" />
            </a>

            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>

            <a
              href={`mailto:${contact.email}`}
              aria-label={`Email ${contact.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            {hasPhone && (
              <a
                href={`tel:${contact.phone}`}
                aria-label={`Call ${contact.phone}`}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Bottom: Get in Touch + Copyright */}
        <div className="mt-10 sm:mt-12 space-y-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted">
              {contact.footer.getInTouchLabel}
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-1 inline-block text-sm sm:text-base font-medium text-ink hover:text-slate transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
            >
              {contact.email}
            </a>
          </div>

          <div className="flex flex-col gap-2 border-t border-ink/15 pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>{contact.footer.copyright}</p>
            <p>{contact.footer.credit}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
