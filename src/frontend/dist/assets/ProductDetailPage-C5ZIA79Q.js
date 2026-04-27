import { b as useParams, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DVe1dsrN.js";
import { M as MOCK_PRODUCTS, u as useCartStore, L as Layout, C as ChevronRight, X } from "./Layout-BuzHp43I.js";
const SIZE_CHART = [
  { size: "XS", bust: "80–84", waist: "60–64", hips: "86–90" },
  { size: "S", bust: "84–88", waist: "64–68", hips: "90–94" },
  { size: "M", bust: "88–92", waist: "68–72", hips: "94–98" },
  { size: "L", bust: "92–96", waist: "72–76", hips: "98–102" },
  { size: "XL", bust: "96–100", waist: "76–80", hips: "102–106" }
];
function SizeGuideModal({
  open,
  onClose
}) {
  const overlayRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);
  if (!open) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref: overlayRef,
      className: "fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-[2px]",
      onClick: (e) => {
        if (e.target === overlayRef.current) onClose();
      },
      onKeyDown: (e) => {
        if (e.key === "Escape") onClose();
      },
      role: "presentation",
      "data-ocid": "size_guide.dialog",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "dialog",
        {
          "aria-labelledby": "size-guide-title",
          className: "relative bg-background w-full max-w-md mx-4 p-8 shadow-2xl open:flex open:flex-col",
          open: true,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: onClose,
                className: "absolute top-4 right-4 p-1 hover:opacity-60 transition-smooth",
                "aria-label": "Close size guide",
                "data-ocid": "size_guide.close_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 20 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                id: "size-guide-title",
                className: "font-display text-xl tracking-wide uppercase mb-1",
                children: "Size Guide"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-nav text-muted-foreground mb-6", children: "All measurements in cm" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "table",
              {
                className: "w-full text-sm border-collapse",
                "data-ocid": "size_guide.table",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 pr-4 text-nav text-muted-foreground font-normal", children: "SIZE" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 px-3 text-nav text-muted-foreground font-normal", children: "BUST" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 px-3 text-nav text-muted-foreground font-normal", children: "WAIST" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 pl-3 text-nav text-muted-foreground font-normal", children: "HIPS" })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: SIZE_CHART.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "tr",
                    {
                      className: "border-b border-border last:border-0",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-4 font-medium text-xs tracking-widest", children: row.size }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-right text-muted-foreground", children: row.bust }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-3 text-right text-muted-foreground", children: row.waist }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pl-3 text-right text-muted-foreground", children: row.hips })
                      ]
                    },
                    row.size
                  )) })
                ]
              }
            )
          ]
        }
      )
    }
  );
}
function RelatedCard({ product, index }) {
  const [hovered, setHovered] = reactExports.useState(false);
  const hasSecond = product.images.length > 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/products/$id",
      params: { id: String(product.id) },
      className: "flex-none w-[200px] md:w-[240px] group",
      "data-ocid": `related.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative aspect-[3/4] bg-muted overflow-hidden mb-3",
            onMouseEnter: () => setHovered(true),
            onMouseLeave: () => setHovered(false),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: product.images[0],
                  alt: product.name,
                  loading: "lazy",
                  className: `absolute inset-0 w-full h-full object-cover transition-all duration-500 ${hasSecond && hovered ? "opacity-0 scale-[1.04]" : "opacity-100 scale-100"} ${!hasSecond ? "group-hover:scale-[1.04]" : ""}`
                }
              ),
              hasSecond && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: product.images[1],
                  alt: "",
                  loading: "lazy",
                  "aria-hidden": "true",
                  className: `absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hovered ? "opacity-100" : "opacity-0"}`
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-wide uppercase truncate", children: product.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
          "$",
          product.price
        ] })
      ]
    }
  );
}
function ProductDetailPage() {
  const { id } = useParams({ from: "/products/$id" });
  const product = MOCK_PRODUCTS.find((p) => p.id === Number(id));
  const addToCart = useCartStore((s) => s.addToCart);
  const [activeImage, setActiveImage] = reactExports.useState(0);
  const [selectedSize, setSelectedSize] = reactExports.useState("");
  const [sizeError, setSizeError] = reactExports.useState(false);
  const [cartState, setCartState] = reactExports.useState("idle");
  const [sizeGuideOpen, setSizeGuideOpen] = reactExports.useState(false);
  const prevIdRef = reactExports.useRef(id);
  if (prevIdRef.current !== id) {
    prevIdRef.current = id;
    setActiveImage(0);
    setSelectedSize("");
    setSizeError(false);
    setCartState("idle");
  }
  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    if (!product) return;
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize
    });
    setCartState("added");
    setTimeout(() => setCartState("idle"), 2e3);
  };
  const handleSizeSelect = (size) => {
    setSelectedSize(size);
    setSizeError(false);
  };
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4",
        "data-ocid": "product_detail.not_found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-3xl tracking-wide", children: "Product Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "The item you're looking for is no longer available." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/products",
              className: "text-nav border-b border-foreground pb-0.5 hover:opacity-60 transition-smooth",
              "data-ocid": "product_detail.back_to_products_link",
              children: "View All Products"
            }
          )
        ]
      }
    ) });
  }
  const relatedProducts = MOCK_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-7xl mx-auto px-4 md:px-8",
        "data-ocid": "product_detail.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "nav",
            {
              className: "flex items-center gap-1.5 text-nav text-muted-foreground py-6 md:py-8",
              "aria-label": "Breadcrumb",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/",
                    className: "hover:text-foreground transition-smooth",
                    "data-ocid": "product_detail.home_link",
                    children: "Home"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/products",
                    className: "hover:text-foreground transition-smooth",
                    "data-ocid": "product_detail.products_link",
                    children: "Products"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground truncate max-w-[180px]", children: product.name })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-[60%_40%] gap-8 lg:gap-16 pb-20 md:pb-28", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col gap-4",
                "data-ocid": "product_detail.gallery",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "img-zoom aspect-[4/5] bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: product.images[activeImage],
                      alt: product.name,
                      loading: "lazy",
                      className: "w-full h-full object-cover"
                    }
                  ) }),
                  product.images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "flex gap-2 overflow-x-auto pb-1",
                      style: { scrollbarWidth: "none" },
                      "data-ocid": "product_detail.thumbnails",
                      children: product.images.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setActiveImage(i),
                          className: `flex-none w-16 h-20 md:w-20 md:h-24 overflow-hidden border-b-2 transition-smooth ${i === activeImage ? "border-foreground" : "border-transparent opacity-50 hover:opacity-80"}`,
                          "aria-label": `View image ${i + 1}`,
                          "data-ocid": `product_detail.thumbnail.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "img",
                            {
                              src: img,
                              alt: "",
                              loading: "lazy",
                              "aria-hidden": "true",
                              className: "w-full h-full object-cover"
                            }
                          )
                        },
                        img
                      ))
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col gap-8 md:sticky md:top-24 md:self-start",
                "data-ocid": "product_detail.info",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-nav text-muted-foreground mb-3 tracking-widest", children: product.category }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl md:text-3xl tracking-wide uppercase leading-tight mb-3", children: product.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xl tracking-wide", children: [
                      "$",
                      product.price
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "product_detail.size_selector", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-nav tracking-widest", children: "Select Size" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setSizeGuideOpen(true),
                          className: "text-nav text-muted-foreground hover:text-foreground transition-smooth underline underline-offset-2",
                          "data-ocid": "size_guide.open_modal_button",
                          children: "Size Guide"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: product.sizes.map((size) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => handleSizeSelect(size),
                        "aria-pressed": selectedSize === size,
                        className: `min-w-[48px] h-11 px-3 border text-xs tracking-widest uppercase transition-smooth ${selectedSize === size ? "bg-foreground text-background border-foreground" : "bg-background text-foreground border-foreground hover:bg-foreground hover:text-background"}`,
                        "data-ocid": `product_detail.size_button.${size.toLowerCase().replace(/[^a-z0-9]/g, "_")}`,
                        children: size
                      },
                      size
                    )) }),
                    sizeError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs text-destructive mt-2 tracking-wide",
                        role: "alert",
                        "data-ocid": "product_detail.size_error",
                        children: "Please select a size"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: handleAddToCart,
                        className: `w-full py-4 text-nav tracking-widest uppercase transition-smooth ${cartState === "added" ? "bg-foreground/70 text-background cursor-default" : "bg-foreground text-background hover:bg-foreground/85"}`,
                        "data-ocid": "product_detail.add_to_cart_button",
                        children: cartState === "added" ? "Added to Cart" : "Add to Cart"
                      }
                    ),
                    cartState === "added" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-nav text-center text-muted-foreground mt-2",
                        "data-ocid": "product_detail.success_state",
                        children: "✓ Item added to your bag"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-6 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: product.description }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-6 border-t border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-nav tracking-widest mb-2", children: "Composition" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: product.materials })
                  ] })
                ]
              }
            )
          ] }),
          relatedProducts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "section",
            {
              className: "pt-16 md:pt-24 pb-20 border-t border-border",
              "data-ocid": "product_detail.related_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl md:text-2xl tracking-wide uppercase mb-8 md:mb-12", children: "You May Also Like" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex gap-4 overflow-x-auto pb-4",
                    style: { scrollbarWidth: "none" },
                    "data-ocid": "product_detail.related_list",
                    children: relatedProducts.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(RelatedCard, { product: p, index: i }, p.id))
                  }
                )
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SizeGuideModal,
      {
        open: sizeGuideOpen,
        onClose: () => setSizeGuideOpen(false)
      }
    )
  ] });
}
export {
  ProductDetailPage as default
};
