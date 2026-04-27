import { Layout } from "@/components/Layout";
import { useCartStore } from "@/stores/cartStore";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { useEffect, useRef } from "react";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice } =
    useCartStore();
  const total = getTotalPrice();
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const listRef = useRef<HTMLUListElement>(null);

  // Fade-in on page load
  useEffect(() => {
    const els = listRef.current?.querySelectorAll<HTMLElement>(".fade-in-up");
    if (!els) return;
    const timer = setTimeout(() => {
      for (const el of Array.from(els)) {
        el.classList.add("is-visible");
      }
    }, 60);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Layout>
      <div
        className="max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-16"
        data-ocid="cart.page"
      >
        {/* Page heading */}
        <div className="mb-10 md:mb-14">
          <h1
            className="font-display text-3xl md:text-4xl tracking-wide uppercase"
            data-ocid="cart.heading"
          >
            Your Bag{" "}
            {itemCount > 0 && (
              <span className="font-body text-sm tracking-widest uppercase text-[#777777] align-middle ml-2">
                ({itemCount} {itemCount === 1 ? "Item" : "Items"})
              </span>
            )}
          </h1>
        </div>

        {items.length === 0 ? (
          /* ── Empty state ── */
          <div
            className="flex flex-col items-center justify-center py-28 text-center"
            data-ocid="cart.empty_state"
          >
            <p className="font-display text-2xl md:text-3xl tracking-wide uppercase mb-3">
              Your Bag Is Empty
            </p>
            <p className="text-sm text-[#777777] mb-10 tracking-wide">
              Discover our latest collections
            </p>
            <Link
              to="/products"
              className="text-nav border border-foreground px-8 py-3 hover:bg-foreground hover:text-background transition-smooth"
              data-ocid="cart.continue_shopping_link"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          /* ── Cart layout ── */
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
            {/* Left column — cart items (65%) */}
            <div className="w-full lg:w-[65%]">
              <ul
                ref={listRef}
                className="divide-y divide-border"
                data-ocid="cart.items_list"
              >
                {items.map((item, i) => (
                  <li
                    key={`${item.id}-${item.size}`}
                    className="fade-in-up flex gap-5 py-7 relative"
                    data-ocid={`cart.item.${i + 1}`}
                  >
                    {/* Square thumbnail */}
                    <div className="w-20 h-20 shrink-0 bg-muted overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      {/* Name + Remove */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-medium uppercase tracking-wide truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#777777] mt-0.5 uppercase tracking-wide">
                            Size: {item.size}
                          </p>
                        </div>
                        {/* Remove button — only X icon changes to red on hover */}
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id, item.size)}
                          aria-label={`Remove ${item.name}`}
                          className="group shrink-0 p-1 -mt-0.5 transition-smooth"
                          data-ocid={`cart.remove_button.${i + 1}`}
                        >
                          <X
                            size={15}
                            strokeWidth={1.5}
                            className="text-foreground group-hover:text-red-500 transition-colors duration-200"
                          />
                        </button>
                      </div>

                      {/* Quantity + Price */}
                      <div className="flex items-center justify-between mt-5">
                        {/* Quantity selector: black circle buttons */}
                        <div
                          className="flex items-center gap-3"
                          data-ocid={`cart.qty_selector.${i + 1}`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.size,
                                item.quantity - 1,
                              )
                            }
                            aria-label="Decrease quantity"
                            className="w-7 h-7 rounded-full bg-foreground text-background flex items-center justify-center hover:opacity-70 transition-smooth"
                            data-ocid={`cart.decrease_button.${i + 1}`}
                          >
                            <Minus size={11} strokeWidth={2} />
                          </button>
                          <span className="w-5 text-center text-sm tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.size,
                                item.quantity + 1,
                              )
                            }
                            aria-label="Increase quantity"
                            className="w-7 h-7 rounded-full bg-foreground text-background flex items-center justify-center hover:opacity-70 transition-smooth"
                            data-ocid={`cart.increase_button.${i + 1}`}
                          >
                            <Plus size={11} strokeWidth={2} />
                          </button>
                        </div>
                        <p className="text-sm font-medium">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column — order summary (35%) */}
            <div
              className="w-full lg:w-[35%] lg:sticky lg:top-28 border border-border p-8"
              data-ocid="cart.summary"
            >
              <h2 className="text-xs uppercase tracking-widest font-medium mb-8">
                Order Summary
              </h2>

              {/* Subtotal */}
              <div className="flex items-center justify-between text-sm mb-4">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>

              {/* Shipping */}
              <div className="flex items-center justify-between text-sm mb-6">
                <span>Shipping</span>
                <span className="text-[#777777] uppercase tracking-wide text-xs">
                  Complimentary
                </span>
              </div>

              {/* Divider */}
              <div className="h-px bg-border mb-6" />

              {/* Total */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-sm font-semibold uppercase tracking-wider">
                  Total
                </span>
                <span className="text-sm font-semibold">
                  ${total.toFixed(2)}
                </span>
              </div>

              {/* Checkout button */}
              <button
                type="button"
                onClick={() => alert("Checkout coming soon")}
                className="w-full h-12 bg-foreground text-background text-nav tracking-widest uppercase hover:bg-foreground/85 transition-smooth mb-6"
                data-ocid="cart.checkout_button"
              >
                Proceed to Checkout
              </button>

              {/* Continue shopping */}
              <div className="text-center">
                <Link
                  to="/products"
                  className="text-xs uppercase tracking-widest text-[#777777] hover-underline hover:text-foreground transition-smooth"
                  data-ocid="cart.continue_shopping_link"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
