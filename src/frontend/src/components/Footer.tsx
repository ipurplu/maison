import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

const SHOP_LINKS = [
  { label: "Women", to: "/products" as const },
  { label: "Men", to: "/products" as const },
  { label: "Kids", to: "/products" as const },
  { label: "Sale", to: "/products" as const },
  { label: "New Arrivals", to: "/products" as const },
];

const HELP_LINKS = [
  { label: "FAQ", to: "/" as const },
  { label: "Shipping & Returns", to: "/" as const },
  { label: "Size Guide", to: "/" as const },
  { label: "Contact Us", to: "/" as const },
];

const ABOUT_LINKS = [
  { label: "Our Story", to: "/" as const },
  { label: "Sustainability", to: "/" as const },
  { label: "Careers", to: "/" as const },
  { label: "Press", to: "/" as const },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer
      className="bg-muted/40 border-t border-border mt-24"
      data-ocid="footer.section"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
        {/* Newsletter */}
        <div className="mb-16 md:mb-20 max-w-lg">
          <h3 className="font-display text-xl mb-2">Stay in the know</h3>
          <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
            New arrivals, exclusive offers and the latest from MAISON —
            delivered to your inbox.
          </p>
          {subscribed ? (
            <p
              className="text-sm tracking-wide"
              data-ocid="footer.subscribe_success"
            >
              Thank you for subscribing.
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex border-b border-foreground"
              data-ocid="footer.newsletter_form"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 bg-transparent py-3 text-sm placeholder:text-muted-foreground outline-none"
                data-ocid="footer.newsletter_input"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="pl-4 pb-3 pt-3 hover:opacity-60 transition-smooth"
                data-ocid="footer.subscribe_button"
              >
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </form>
          )}
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 md:gap-8 mb-16">
          <div>
            <h4 className="text-nav mb-5 text-foreground">Shop</h4>
            <ul className="space-y-3">
              {SHOP_LINKS.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-muted-foreground hover:text-foreground transition-smooth hover-underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-nav mb-5 text-foreground">Help</h4>
            <ul className="space-y-3">
              {HELP_LINKS.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-muted-foreground hover:text-foreground transition-smooth hover-underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-nav mb-5 text-foreground">About</h4>
            <ul className="space-y-3">
              {ABOUT_LINKS.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-muted-foreground hover:text-foreground transition-smooth hover-underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground">
            © {year} MAISON. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Cookies"].map((label) => (
              <Link
                key={label}
                to="/"
                className="text-xs text-muted-foreground hover:text-foreground transition-smooth"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
