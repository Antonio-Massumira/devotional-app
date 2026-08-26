import Link from "next/link";

const links = [
  { href: "/", label: "Hoje" },
  { href: "/arquivo", label: "Arquivo" },
  { href: "/admin", label: "Admin" },
];

export function Header() {
  return (
    <header className="border-b border-church-primary/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-church-accent">Igreja Evangélica</p>
          <h1 className="text-base font-bold text-church-primary sm:text-lg">
            Assembleia de Deus Ministério Laulane
          </h1>
        </div>
        <nav className="flex flex-wrap gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md border border-church-primary/15 px-3 py-1.5 text-sm font-medium text-church-primary transition hover:bg-church-primary hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
