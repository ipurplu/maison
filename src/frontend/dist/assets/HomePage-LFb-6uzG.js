import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DVe1dsrN.js";
import { L as Layout, F as FEATURED_PRODUCTS } from "./Layout-BuzHp43I.js";
function useScrollAnimation() {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const targets = container.querySelectorAll(".fade-in-up");
    if (targets.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    for (const el of targets) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return ref;
}
function useElementAnimation() {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}
function ProductCard({ product, index }) {
  const [hovered, setHovered] = reactExports.useState(false);
  const hasSecond = product.images.length > 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/products/$id",
      params: { id: String(product.id) },
      className: "group block fade-in-up",
      "data-ocid": `featured.item.${index + 1}`,
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden", style: { aspectRatio: "3/4" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.images[0],
              alt: product.name,
              loading: "lazy",
              className: "absolute inset-0 w-full h-full object-cover transition-all duration-700",
              style: {
                opacity: hasSecond && hovered ? 0 : 1,
                transform: !hasSecond && hovered ? "scale(1.05)" : "scale(1)"
              }
            }
          ),
          hasSecond && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.images[1],
              alt: `${product.name} alternate`,
              loading: "lazy",
              className: "absolute inset-0 w-full h-full object-cover transition-opacity duration-700",
              style: { opacity: hovered ? 1 : 0 }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-3 pb-1 space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-nav text-foreground tracking-wide", children: product.name.toUpperCase() }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm", style: { color: "#777777" }, children: [
            "$",
            product.price
          ] })
        ] })
      ]
    }
  );
}
function CategoryCard({ label, image, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/products",
      search: { category: label },
      className: "group block relative overflow-hidden cursor-pointer fade-in-up",
      style: { aspectRatio: "3/4" },
      "data-ocid": `category.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: image,
            alt: label,
            loading: "lazy",
            className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 p-6 md:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display italic text-2xl md:text-3xl text-white tracking-wide", children: label }) })
      ]
    }
  );
}
const CATEGORIES_DATA = [
  {
    label: "Women",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop",
    index: 0
  },
  {
    label: "Men",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop",
    index: 1
  },
  {
    label: "Kids",
    image: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=800&auto=format&fit=crop",
    index: 2
  }
];
const DISPLAY_FEATURED = FEATURED_PRODUCTS.slice(0, 6);
function HomePage() {
  const heroRef = useElementAnimation();
  const categoriesRef = useScrollAnimation();
  const editorialRef = useElementAnimation();
  const featuredRef = useScrollAnimation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative w-full overflow-hidden",
        style: { height: "100vh" },
        "data-ocid": "home.hero.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&auto=format&fit=crop",
              alt: "New Collection — MAISON SS25",
              className: "absolute inset-0 w-full h-full object-cover",
              loading: "eager"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0",
              style: { background: "rgba(0,0,0,0.20)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: heroRef,
              className: "relative z-10 h-full flex flex-col items-center justify-center text-center px-6 fade-in-up",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 font-body uppercase tracking-[0.3em] text-xs mb-4", children: "MAISON SS25" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display italic text-white text-5xl md:text-7xl lg:text-8xl tracking-widest uppercase mb-8 leading-tight", children: "New Collection" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/products",
                    className: "inline-block font-body uppercase tracking-[0.2em] text-xs text-white border border-white/80 px-10 py-3.5 hover:bg-white hover:text-foreground transition-smooth",
                    "data-ocid": "home.hero.explore_button",
                    children: "Explore Now"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 opacity-60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-white uppercase tracking-[0.2em] text-[10px]", children: "Scroll" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-10 bg-white/60 animate-pulse" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        ref: categoriesRef,
        className: "section-padding bg-background",
        "data-ocid": "home.categories.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 md:mb-14 fade-in-up", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground uppercase tracking-[0.25em] text-xs mb-2", children: "Discover" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display italic text-3xl md:text-4xl tracking-wide", children: "Shop by Category" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6", children: CATEGORIES_DATA.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryCard, { ...cat, index: i }, cat.label)) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        ref: editorialRef,
        className: "relative w-full overflow-hidden fade-in-up",
        style: { height: "clamp(280px, 40vw, 600px)" },
        "data-ocid": "home.editorial.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&auto=format&fit=crop",
              alt: "The Art of Dressing — editorial fashion",
              className: "absolute inset-0 w-full h-full object-cover",
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-l from-black/55 via-black/10 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 h-full flex items-center justify-end px-8 md:px-16 lg:px-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right max-w-sm md:max-w-md", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display italic text-white text-3xl md:text-5xl lg:text-6xl leading-tight tracking-wide", children: [
              "The Art of",
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              "Dressing"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/products",
                className: "inline-block mt-6 font-body uppercase tracking-[0.2em] text-xs text-white border-b border-white/70 pb-0.5 hover:border-white transition-smooth",
                "data-ocid": "home.editorial.shop_link",
                children: "View All"
              }
            )
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        ref: featuredRef,
        className: "section-padding bg-background",
        "data-ocid": "home.featured.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 md:mb-14 flex items-end justify-between fade-in-up", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground uppercase tracking-[0.25em] text-xs mb-2", children: "Curated for You" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display italic text-3xl md:text-4xl tracking-wide", children: "Featured" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/products",
                className: "hidden md:inline-block font-body uppercase tracking-[0.15em] text-xs border-b border-foreground pb-0.5 hover:opacity-50 transition-smooth",
                "data-ocid": "home.featured.view_all_link",
                children: "View All"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10", children: DISPLAY_FEATURED.map((product, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index }, product.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 text-center md:hidden fade-in-up", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/products",
              className: "inline-block font-body uppercase tracking-[0.15em] text-xs border-b border-foreground pb-0.5 hover:opacity-50 transition-smooth",
              "data-ocid": "home.featured.view_all_mobile_link",
              children: "View All Products"
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "section-padding",
        style: { background: "#F7F7F5" },
        "data-ocid": "home.newsletter.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto px-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body uppercase tracking-[0.25em] text-xs text-muted-foreground mb-3", children: "Stay Informed" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display italic text-2xl md:text-3xl mb-6 tracking-wide", children: "Join the Inner Circle" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground mb-8 leading-relaxed", children: "Be the first to know about new arrivals, exclusive offers, and editorial content." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              className: "flex gap-0 border border-foreground",
              onSubmit: (e) => e.preventDefault(),
              "data-ocid": "home.newsletter.form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "email",
                    placeholder: "Your email address",
                    "aria-label": "Email address for newsletter",
                    className: "flex-1 px-4 py-3 bg-transparent font-body text-sm placeholder:text-muted-foreground focus:outline-none",
                    "data-ocid": "home.newsletter.input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "submit",
                    className: "px-6 py-3 bg-foreground text-background font-body uppercase tracking-[0.15em] text-xs hover:opacity-70 transition-smooth shrink-0",
                    "data-ocid": "home.newsletter.submit_button",
                    children: "Subscribe"
                  }
                )
              ]
            }
          )
        ] })
      }
    )
  ] });
}
export {
  HomePage as default
};
