const year = new Date().getFullYear();

const links = [
  { label: "Email", href: "mailto:hello@minjystable.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Pinterest", href: "https://pinterest.com" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 px-6 py-10 text-sm text-[var(--ink-soft)] sm:flex-row sm:justify-between">
        <p>© {year} Minjy&apos;s Table. All rights reserved.</p>
        <div className="flex gap-5">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              className="transition-colors hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
