import Link from "next/link";

type HeaderProps = {
  activePage?: "home" | "beans" | "roasting" | "cafes";
};

export default function Header({ activePage = "home" }: HeaderProps) {
  const navLinks = [
    { title: "Beans", href: "/beans", page: "beans" },
    { title: "Roasting", href: "/roasting", page: "roasting" },
    { title: "Cafés", href: "/cafes", page: "cafes" },
  ];

  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        {/* Brand Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight">
          <span className="text-white">Roast</span>
          <span className="text-amber-500">Craft</span>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.page}
              href={link.href}
              className={`border-b-2 pb-1 text-xs font-medium transition-colors ${
                activePage === link.page
                  ? "border-amber-500 text-amber-400"
                  : "border-transparent text-stone-300 hover:text-amber-400"
              }`}
            >
              {link.title}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
