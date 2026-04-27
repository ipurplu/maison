import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DVe1dsrN.js";
import { c as createLucideIcon, u as useCartStore, L as Layout, X } from "./Layout-BuzHp43I.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode);
function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice } = useCartStore();
  const total = getTotalPrice();
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const listRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    var _a;
    const els = (_a = listRef.current) == null ? void 0 : _a.querySelectorAll(".fade-in-up");
    if (!els) return;
    const timer = setTimeout(() => {
      for (const el of Array.from(els)) {
        el.classList.add("is-visible");
      }
    }, 60);
    return () => clearTimeout(timer);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-16",
      "data-ocid": "cart.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-10 md:mb-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "h1",
          {
            className: "font-display text-3xl md:text-4xl tracking-wide uppercase",
            "data-ocid": "cart.heading",
            children: [
              "Your Bag",
              " ",
              itemCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-body text-sm tracking-widest uppercase text-[#777777] align-middle ml-2", children: [
                "(",
                itemCount,
                " ",
                itemCount === 1 ? "Item" : "Items",
                ")"
              ] })
            ]
          }
        ) }),
        items.length === 0 ? (
          /* ── Empty state ── */
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center py-28 text-center",
              "data-ocid": "cart.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl md:text-3xl tracking-wide uppercase mb-3", children: "Your Bag Is Empty" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#777777] mb-10 tracking-wide", children: "Discover our latest collections" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/products",
                    className: "text-nav border border-foreground px-8 py-3 hover:bg-foreground hover:text-background transition-smooth",
                    "data-ocid": "cart.continue_shopping_link",
                    children: "Continue Shopping"
                  }
                )
              ]
            }
          )
        ) : (
          /* ── Cart layout ── */
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-10 lg:gap-16 items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full lg:w-[65%]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "ul",
              {
                ref: listRef,
                className: "divide-y divide-border",
                "data-ocid": "cart.items_list",
                children: items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "fade-in-up flex gap-5 py-7 relative",
                    "data-ocid": `cart.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 shrink-0 bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: item.image,
                          alt: item.name,
                          loading: "lazy",
                          className: "w-full h-full object-cover"
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium uppercase tracking-wide truncate", children: item.name }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[#777777] mt-0.5 uppercase tracking-wide", children: [
                              "Size: ",
                              item.size
                            ] })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => removeFromCart(item.id, item.size),
                              "aria-label": `Remove ${item.name}`,
                              className: "group shrink-0 p-1 -mt-0.5 transition-smooth",
                              "data-ocid": `cart.remove_button.${i + 1}`,
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                X,
                                {
                                  size: 15,
                                  strokeWidth: 1.5,
                                  className: "text-foreground group-hover:text-red-500 transition-colors duration-200"
                                }
                              )
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              className: "flex items-center gap-3",
                              "data-ocid": `cart.qty_selector.${i + 1}`,
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: () => updateQuantity(
                                      item.id,
                                      item.size,
                                      item.quantity - 1
                                    ),
                                    "aria-label": "Decrease quantity",
                                    className: "w-7 h-7 rounded-full bg-foreground text-background flex items-center justify-center hover:opacity-70 transition-smooth",
                                    "data-ocid": `cart.decrease_button.${i + 1}`,
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 11, strokeWidth: 2 })
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 text-center text-sm tabular-nums", children: item.quantity }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: () => updateQuantity(
                                      item.id,
                                      item.size,
                                      item.quantity + 1
                                    ),
                                    "aria-label": "Increase quantity",
                                    className: "w-7 h-7 rounded-full bg-foreground text-background flex items-center justify-center hover:opacity-70 transition-smooth",
                                    "data-ocid": `cart.increase_button.${i + 1}`,
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 11, strokeWidth: 2 })
                                  }
                                )
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium", children: [
                            "$",
                            (item.price * item.quantity).toFixed(2)
                          ] })
                        ] })
                      ] })
                    ]
                  },
                  `${item.id}-${item.size}`
                ))
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "w-full lg:w-[35%] lg:sticky lg:top-28 border border-border p-8",
                "data-ocid": "cart.summary",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xs uppercase tracking-widest font-medium mb-8", children: "Order Summary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm mb-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      "$",
                      total.toFixed(2)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm mb-6", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#777777] uppercase tracking-wide text-xs", children: "Complimentary" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border mb-6" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-8", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold uppercase tracking-wider", children: "Total" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold", children: [
                      "$",
                      total.toFixed(2)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => alert("Checkout coming soon"),
                      className: "w-full h-12 bg-foreground text-background text-nav tracking-widest uppercase hover:bg-foreground/85 transition-smooth mb-6",
                      "data-ocid": "cart.checkout_button",
                      children: "Proceed to Checkout"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/products",
                      className: "text-xs uppercase tracking-widest text-[#777777] hover-underline hover:text-foreground transition-smooth",
                      "data-ocid": "cart.continue_shopping_link",
                      children: "Continue Shopping"
                    }
                  ) })
                ]
              }
            )
          ] })
        )
      ]
    }
  ) });
}
export {
  CartPage as default
};
