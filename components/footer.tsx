import Link from "next/link";

export default function Footer() {
  const navLinks = [
    { title: "Home", href: "/" },
    { title: "Beans", href: "/beans" },
    { title: "Roasting", href: "/roasting" },
    { title: "Cafés", href: "/cafes" },
  ];

  return (
    <footer className="border-t border-stone-800 bg-stone-950">
      <div className="mx-auto grid max-w-[840px] gap-10 px-5 py-12 md:grid-cols-3">
        {/* Brand Information */}
        <div>
          <Link href="/" className="text-xl font-bold tracking-tight">
            <span className="text-white">Roast</span>
            <span className="text-amber-500">Craft</span>
          </Link>

          <p className="mt-4 max-w-xs text-xs leading-6 text-stone-400">
            Discover the world of specialty coffee, from carefully selected
            beans to perfectly crafted roasts.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-xs font-bold tracking-widest text-white">
            QUICK LINKS
          </h3>

          <nav className="flex flex-col items-start gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-stone-400 transition-colors hover:text-amber-400"
              >
                {link.title}
              </Link>
            ))}
          </nav>
        </div>

        {/* Opening Hours */}
        <div>
          <h3 className="mb-4 text-xs font-bold tracking-widest text-white">
            OPENING HOURS
          </h3>

          <p className="text-xs leading-6 text-stone-400">Monday – Saturday</p>

          <p className="text-xs leading-6 text-stone-400">
            08:00 AM – 06:00 PM
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-stone-800">
        <div className="mx-auto flex max-w-[840px] flex-col items-center justify-between gap-3 px-5 py-5 text-center md:flex-row">
          <p className="text-[10px] text-stone-500">
            © 2026 RoastCraft. All rights reserved. Mandana Mohebi
          </p>

          <p className="text-[10px] text-stone-500">
            Crafted with passion for coffee.
          </p>
        </div>
      </div>
    </footer>
  );
}
