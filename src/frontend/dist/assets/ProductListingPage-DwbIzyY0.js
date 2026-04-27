import { u as useSearch, a as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DVe1dsrN.js";
import { M as MOCK_PRODUCTS, L as Layout } from "./Layout-BuzHp43I.js";
const FILTERS = [
  { label: "ALL", value: "ALL" },
  { label: "WOMEN", value: "Women" },
  { label: "MEN", value: "Men" },
  { label: "KIDS", value: "Kids" },
  { label: "SALE", value: "Sale" }
];
function SkeletonCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[3/4] bg-muted" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 h-3 bg-muted w-3/4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 h-3 bg-muted w-1/4" })
  ] });
}
function ProductCard({ product, index }) {
  const hasSecondImage = product.images.length >= 2;
  const cardRef = reactExports.useRef(null);
  const delay = `${index * 0.05}s`;
  reactExports.useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => {
        el.classList.add("is-visible");
      });
      return () => cancelAnimationFrame(raf2);
    });
    return () => cancelAnimationFrame(raf);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      ref: cardRef,
      to: "/products/$id",
      params: { id: String(product.id) },
      className: "group block fade-in-up",
      style: { transitionDelay: delay },
      "data-ocid": `products.item.${index + 1}`,
      "aria-label": `${product.name} — $${product.price}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[3/4] overflow-hidden bg-muted", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.images[0],
              alt: product.name,
              loading: "lazy",
              className: [
                "absolute inset-0 w-full h-full object-cover",
                hasSecondImage ? "transition-opacity duration-500 ease-in-out group-hover:opacity-0" : "transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              ].join(" ")
            }
          ),
          hasSecondImage && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.images[1],
              alt: `${product.name} alternate view`,
              loading: "lazy",
              className: "absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100",
              "aria-hidden": "true"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-widest uppercase text-foreground truncate", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-sm text-[#777777]", children: [
            "$",
            product.price
          ] })
        ] })
      ]
    }
  );
}
const SKELETON_KEYS = [
  "s1",
  "s2",
  "s3",
  "s4",
  "s5",
  "s6",
  "s7",
  "s8",
  "s9",
  "s10",
  "s11",
  "s12"
];
function ProductListingPage() {
  const rawSearch = useSearch({ strict: false });
  const categoryParam = (rawSearch == null ? void 0 : rawSearch.category) ?? "ALL";
  const activeFilter = ["ALL", "Women", "Men", "Kids", "Sale"].includes(categoryParam) ? categoryParam : "ALL";
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, []);
  const filtered = activeFilter === "ALL" ? MOCK_PRODUCTS : MOCK_PRODUCTS.filter((p) => p.category === activeFilter);
  const handleFilter = reactExports.useCallback(
    (value) => {
      navigate({
        to: "/products",
        search: value === "ALL" ? {} : { category: value }
      });
    },
    [navigate]
  );
  const heading = activeFilter === "ALL" ? "ALL" : activeFilter.toUpperCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-12 md:py-20",
      "data-ocid": "products.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 md:mb-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl md:text-4xl lg:text-5xl tracking-wide", children: heading }),
          !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-xs tracking-widest uppercase text-[#777777]", children: [
            filtered.length,
            " ",
            filtered.length === 1 ? "ITEM" : "ITEMS"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex flex-wrap gap-2 mb-10 md:mb-14",
            "aria-label": "Filter by category",
            "data-ocid": "products.filter.tab",
            children: FILTERS.map(({ label, value }) => {
              const isActive = activeFilter === value;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => handleFilter(value),
                  className: [
                    "px-5 py-2 text-xs tracking-widest uppercase border transition-colors duration-200 cursor-pointer",
                    isActive ? "bg-foreground text-background border-foreground" : "bg-background text-foreground border-foreground hover:bg-muted"
                  ].join(" "),
                  "aria-pressed": isActive,
                  "data-ocid": `products.filter.${value.toLowerCase()}`,
                  children: label
                },
                value
              );
            })
          }
        ),
        isLoading ? (
          /* Skeleton grid */
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14",
              "aria-label": "Loading products",
              "data-ocid": "products.loading_state",
              children: SKELETON_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, k))
            }
          )
        ) : filtered.length === 0 ? (
          /* Empty state */
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center py-32 text-center",
              "data-ocid": "products.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl md:text-3xl tracking-wide mb-4", children: "No Items Found" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-widest uppercase text-[#777777] mb-8", children: "There are no products in this category" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleFilter("ALL"),
                    className: "px-8 py-3 text-xs tracking-widest uppercase border border-foreground hover:bg-foreground hover:text-background transition-colors duration-200",
                    "data-ocid": "products.empty_state.show_all_button",
                    children: "View All"
                  }
                )
              ]
            }
          )
        ) : (
          /* Product grid */
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14",
              "data-ocid": "products.list",
              children: filtered.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i }, product.id))
            }
          )
        )
      ]
    }
  ) });
}
export {
  ProductListingPage as default
};
