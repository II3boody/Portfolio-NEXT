import Image from "next/image";

const links = [["About", "#about"], ["Projects", "#projects"], ["Skills", "#skills"], ["Contact", "#contact"]];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a href="#" aria-label="Abdelrahman Khalid, home">
          <Image src="/ak-logo-white.webp" alt="AK logo" width={24} height={32} priority />
        </a>
        <ul className="flex gap-6 text-sm">
          {links.map(([label, href]) => (
            <li key={href}><a href={href} className="opacity-70 transition-opacity hover:opacity-100">{label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
