import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Facebook, Twitter, Instagram, Github } from "lucide-react";
import { Logo } from "./Logo";

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-950">
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-4">
          {/* Brand block */}
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-ink-600 dark:text-ink-400 max-w-xs">
              A trusted home for finding lifelong companions. We connect loving
              families with pets who need a forever home.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[
                { Icon: Facebook, href: "#", label: "Facebook" },
                { Icon: Twitter, href: "#", label: "Twitter" },
                { Icon: Instagram, href: "#", label: "Instagram" },
                { Icon: Github, href: "#", label: "GitHub" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-ink-200 dark:border-ink-700 text-ink-600 dark:text-ink-300 hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-ink-900 dark:text-ink-100">
              Explore
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { to: "/", label: "Home" },
                { to: "/pets", label: "All Pets" },
                { to: "/dashboard/add-pet", label: "Add a Pet" },
                { to: "/dashboard/my-requests", label: "My Requests" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-ink-600 dark:text-ink-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-ink-900 dark:text-ink-100">
              Resources
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#about" className="text-ink-600 dark:text-ink-400 hover:text-brand-600">About Us</a></li>
              <li><a href="#how" className="text-ink-600 dark:text-ink-400 hover:text-brand-600">How It Works</a></li>
              <li><a href="#tips" className="text-ink-600 dark:text-ink-400 hover:text-brand-600">Pet Care Tips</a></li>
              <li><a href="#stories" className="text-ink-600 dark:text-ink-400 hover:text-brand-600">Success Stories</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-ink-900 dark:text-ink-100">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-ink-600 dark:text-ink-400">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-brand-600 shrink-0" />
                <span>221B Baker Street, Adoption Lane, City</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-600 shrink-0" />
                <a href="tel:+18001234567" className="hover:text-brand-600">+1 (800) 123-4567</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-600 shrink-0" />
                <a href="mailto:hello@pawhaven.com" className="hover:text-brand-600">hello@pawhaven.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ink-100 dark:border-ink-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-ink-500">
          <p>© {year} PawHaven. All rights reserved.</p>
          <p>Built with care for pets and the people who love them.</p>
        </div>
      </div>
    </footer>
  );
};
