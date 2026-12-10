import { Link } from "react-router-dom";
import icon from "@/assets/pause-bars.png";
import { SITE } from "@/config/site";
import { AppleGlyph } from "./AppStoreBadge";

const Footer = () => (
  <footer className="border-t border-border/60 px-6 py-14">
    <div className="mx-auto max-w-6xl">
      <div className="grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <img src={icon} alt="Pause logo" className="h-8 w-auto" />
            <span className="font-display text-lg font-bold">{SITE.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Pause helps you protect your attention without turning it into another feed.
          </p>
          <a
            href={SITE.appStoreUrl}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-secondary"
          >
            <AppleGlyph className="h-4 w-4" />
            {SITE.ctaLabel}
          </a>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Product</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/#features" className="transition-colors hover:text-foreground">Features</Link></li>
            <li><Link to="/#strict-mode" className="transition-colors hover:text-foreground">Strict Mode</Link></li>
            <li><Link to="/#how-it-works" className="transition-colors hover:text-foreground">How It Works</Link></li>
            <li><Link to="/faq" className="transition-colors hover:text-foreground">FAQ</Link></li>
            <li><Link to="/blog" className="transition-colors hover:text-foreground">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/contact" className="transition-colors hover:text-foreground">Contact</Link></li>
            <li><Link to="/privacy-policy" className="transition-colors hover:text-foreground">Privacy Policy</Link></li>
            <li><Link to="/terms" className="transition-colors hover:text-foreground">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground/70">
        <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href="https://fazier.com/launches/pauseappblocker.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pause on Fazier"
            className="opacity-60 transition-opacity hover:opacity-100"
          >
            <img
              src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=neutral"
              width={120}
              alt="Fazier badge"
              className="h-auto w-[120px]"
              loading="lazy"
            />
          </a>
          <a
            href="https://twelve.tools"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Featured on Twelve Tools"
            className="opacity-60 grayscale invert transition-opacity hover:opacity-90"
          >
            <img
              src="https://twelve.tools/badge0-white.svg"
              width={148}
              height={40}
              alt="Featured on Twelve Tools"
              className="h-auto w-[104px]"
              loading="lazy"
            />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
