import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border-light">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/appLogo.png"
            alt="CalkAI"
            width={36}
            height={36}
            className="rounded-lg"
          />
          <span className="text-lg font-semibold">CalkAI</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="#features"
            className="hidden sm:block text-sm text-secondary-text hover:text-foreground transition-colors"
          >
            Features
          </Link>
          <Link
            href="#pricing"
            className="hidden sm:block text-sm text-secondary-text hover:text-foreground transition-colors"
          >
            Pricing
          </Link>
          <a
            href="#download"
            className="px-4 py-2 text-sm font-medium rounded-full bg-accent text-white hover:bg-accent/90 transition-colors"
          >
            Download
          </a>
        </div>
      </div>
    </nav>
  );
}
