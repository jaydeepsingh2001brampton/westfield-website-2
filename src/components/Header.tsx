import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";

const navLinks = [
  { href: "#highlights", label: "Highlights" },
  { href: "#pricing", label: "Pricing" },
  { href: "#floorplans", label: "Floorplans" },
  { href: "#community", label: "Community" },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4 md:px-8 py-3.5 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src={images.logo}
            alt="Westfield by Great Gulf logo"
            width={160}
            height={44}
            className="h-9 w-auto md:h-11"
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#register-hero"
          className="bg-primary hover:bg-primary-light text-white font-semibold py-2.5 px-5 rounded-sm transition-colors text-sm tracking-wide"
        >
          Register Now
        </a>
      </div>
    </header>
  );
}
