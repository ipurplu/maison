import { CATEGORIES } from "@/data/products";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronRight, X } from "lucide-react";
import { useEffect } from "react";

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SideMenu({ isOpen, onClose }: SideMenuProps) {
  const navigate = useNavigate();

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleCategoryClick = (href: string) => {
    onClose();
    // Parse path and search from href
    const [path, search] = href.split("?");
    const searchParams = search
      ? Object.fromEntries(new URLSearchParams(search))
      : {};
    navigate({ to: path, search: searchParams });
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-foreground/20 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        onKeyUp={(e) => {
          if (e.key === "Enter" || e.key === " ") onClose();
        }}
        aria-hidden="true"
        data-ocid="sidemenu.backdrop"
      />

      {/* Panel */}
      <dialog
        aria-label="Navigation menu"
        open={isOpen}
        className={`fixed left-0 top-0 h-full z-50 bg-background w-80 max-w-[85vw] flex flex-col shadow-xl m-0 p-0 border-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          transition: "transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
        data-ocid="sidemenu.panel"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <span className="font-display text-base tracking-[0.18em] uppercase">
            Menu
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-1 -mr-1 hover:opacity-60 transition-smooth"
            data-ocid="sidemenu.close_button"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Categories */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul>
            {CATEGORIES.map(({ label, href }) => (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => handleCategoryClick(href)}
                  className="w-full flex items-center justify-between px-6 py-4 text-nav hover:bg-muted transition-smooth group text-left"
                  data-ocid={`sidemenu.category_link.${label.toLowerCase()}`}
                >
                  <span>{label}</span>
                  <ChevronRight
                    size={14}
                    strokeWidth={1.5}
                    className="opacity-0 group-hover:opacity-100 transition-smooth"
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* Divider */}
          <div className="h-px bg-border mx-6 my-4" />

          {/* Secondary links */}
          <ul>
            {[
              { label: "New Arrivals", to: "/products" as const },
              { label: "Lookbook", to: "/" as const },
              { label: "Stores", to: "/" as const },
            ].map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  onClick={onClose}
                  className="block px-6 py-3 text-nav text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
                  data-ocid={`sidemenu.secondary_link.${label.toLowerCase().replace(" ", "_")}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-border">
          <p className="text-[11px] text-muted-foreground tracking-wider uppercase">
            Free shipping over $150
          </p>
        </div>
      </dialog>
    </>
  );
}
