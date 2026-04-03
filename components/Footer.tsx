import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border-light">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Image
            src="/appLogo.png"
            alt="CalkAI"
            width={28}
            height={28}
            className="rounded-lg"
          />
          <span className="text-sm text-secondary-text">
            &copy; {new Date().getFullYear()} CalkAI. All rights reserved.
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm text-secondary-text">
          <Link href="/privacypolicy" className="hover:text-foreground transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-foreground transition-colors">
            Terms of Service
          </Link>
          <Link href="#" className="hover:text-foreground transition-colors">
            Support
          </Link>
        </div>
      </div>
    </footer>
  );
}
