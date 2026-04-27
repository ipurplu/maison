import { useCartStore } from "@/stores/cartStore";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, User } from "lucide-react";

interface NavbarProps {
  onMenuOpen: () => void;
}

export function Navbar({ onMenuOpen }: NavbarProps) {
  const navigate = useNavigate();
  const totalItems = useCartStore((s) => s.getTotalItems());

  return (
    <header
      className="sticky top-0 z-40 bg-background border-b border-border"
      style={{ backdropFilter: "blur(8px)" }}
    >
      <nav
        className="flex items-center justify-between px-4 md:px-8 h-14 md:h-16"
        aria-label="Main navigation"
      >
        {/* Left: hamburger */}
        <div className="flex items-center gap-4 w-1/3">
          <button
            type="button"
            onClick={onMenuOpen}
            aria-label="Open menu"
            className="p-1 -ml-1 hover:opacity-60 transition-smooth"
            data-ocid="navbar.menu_button"
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Center: logo */}
        <div className="flex items-center justify-center w-1/3">
          <Link
            to="/"
            className="font-display text-lg md:text-xl tracking-[0.2em] uppercase hover:opacity-70 transition-smooth"
            data-ocid="navbar.logo_link"
          >
            MAISON
          </Link>
        </div>

        {/* Right: icons */}
        <div className="flex items-center justify-end gap-3 md:gap-4 w-1/3">
          <button
            type="button"
            onClick={() => navigate({ to: "/products" })}
            aria-label="Search"
            className="p-1 hover:opacity-60 transition-smooth"
            data-ocid="navbar.search_button"
          >
            <Search size={18} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="Account"
            className="p-1 hover:opacity-60 transition-smooth hidden md:block"
            data-ocid="navbar.account_button"
          >
            <User size={18} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => navigate({ to: "/cart" })}
            aria-label={`Shopping bag, ${totalItems} items`}
            className="p-1 hover:opacity-60 transition-smooth relative"
            data-ocid="navbar.cart_button"
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
            {totalItems > 0 && (
              <span
                className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-foreground text-background rounded-full text-[9px] font-medium flex items-center justify-center"
                data-ocid="navbar.cart_badge"
              >
                {totalItems > 9 ? "9+" : totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
