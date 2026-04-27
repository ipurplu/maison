import { Layout } from "@/components/Layout";
import { MOCK_PRODUCTS } from "@/data/products";
import { useCartStore } from "@/stores/cartStore";
import type { Product } from "@/types/product";
import { Link, useParams } from "@tanstack/react-router";
import { ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Size Guide Modal ──────────────────────────────────────────────────────────

const SIZE_CHART = [
  { size: "XS", bust: "80–84", waist: "60–64", hips: "86–90" },
  { size: "S", bust: "84–88", waist: "64–68", hips: "90–94" },
  { size: "M", bust: "88–92", waist: "68–72", hips: "94–98" },
  { size: "L", bust: "92–96", waist: "72–76", hips: "98–102" },
  { size: "XL", bust: "96–100", waist: "76–80", hips: "102–106" },
];

function SizeGuideModal({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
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

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      role="presentation"
      data-ocid="size_guide.dialog"
    >
      <dialog
        aria-labelledby="size-guide-title"
        className="relative bg-background w-full max-w-md mx-4 p-8 shadow-2xl open:flex open:flex-col"
        open
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1 hover:opacity-60 transition-smooth"
          aria-label="Close size guide"
          data-ocid="size_guide.close_button"
        >
          <X size={20} />
        </button>

        <h2
          id="size-guide-title"
          className="font-display text-xl tracking-wide uppercase mb-1"
        >
          Size Guide
        </h2>
        <p className="text-nav text-muted-foreground mb-6">
          All measurements in cm
        </p>

        <table
          className="w-full text-sm border-collapse"
          data-ocid="size_guide.table"
        >
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 pr-4 text-nav text-muted-foreground font-normal">
                SIZE
              </th>
              <th className="text-right py-2 px-3 text-nav text-muted-foreground font-normal">
                BUST
              </th>
              <th className="text-right py-2 px-3 text-nav text-muted-foreground font-normal">
                WAIST
              </th>
              <th className="text-right py-2 pl-3 text-nav text-muted-foreground font-normal">
                HIPS
              </th>
            </tr>
          </thead>
          <tbody>
            {SIZE_CHART.map((row) => (
              <tr
                key={row.size}
                className="border-b border-border last:border-0"
              >
                <td className="py-3 pr-4 font-medium text-xs tracking-widest">
                  {row.size}
                </td>
                <td className="py-3 px-3 text-right text-muted-foreground">
                  {row.bust}
                </td>
                <td className="py-3 px-3 text-right text-muted-foreground">
                  {row.waist}
                </td>
                <td className="py-3 pl-3 text-right text-muted-foreground">
                  {row.hips}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </dialog>
    </div>
  );
}

// ─── Related Product Card ──────────────────────────────────────────────────────

function RelatedCard({ product, index }: { product: Product; index: number }) {
  const [hovered, setHovered] = useState(false);
  const hasSecond = product.images.length > 1;

  return (
    <Link
      to="/products/$id"
      params={{ id: String(product.id) }}
      className="flex-none w-[200px] md:w-[240px] group"
      data-ocid={`related.item.${index + 1}`}
    >
      <div
        className="relative aspect-[3/4] bg-muted overflow-hidden mb-3"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
            hasSecond && hovered
              ? "opacity-0 scale-[1.04]"
              : "opacity-100 scale-100"
          } ${!hasSecond ? "group-hover:scale-[1.04]" : ""}`}
        />
        {hasSecond && (
          <img
            src={product.images[1]}
            alt=""
            loading="lazy"
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>
      <p className="text-xs tracking-wide uppercase truncate">{product.name}</p>
      <p className="text-xs text-muted-foreground mt-0.5">${product.price}</p>
    </Link>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function ProductDetailPage() {
  const { id } = useParams({ from: "/products/$id" });
  const product = MOCK_PRODUCTS.find((p) => p.id === Number(id));
  const addToCart = useCartStore((s) => s.addToCart);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [sizeError, setSizeError] = useState(false);
  const [cartState, setCartState] = useState<"idle" | "added">("idle");
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const prevIdRef = useRef<string>(id);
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
      size: selectedSize,
    });
    setCartState("added");
    setTimeout(() => setCartState("idle"), 2000);
  };

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
    setSizeError(false);
  };

  // ── 404 ──
  if (!product) {
    return (
      <Layout>
        <div
          className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4"
          data-ocid="product_detail.not_found"
        >
          <p className="font-display text-3xl tracking-wide">
            Product Not Found
          </p>
          <p className="text-sm text-muted-foreground">
            The item you're looking for is no longer available.
          </p>
          <Link
            to="/products"
            className="text-nav border-b border-foreground pb-0.5 hover:opacity-60 transition-smooth"
            data-ocid="product_detail.back_to_products_link"
          >
            View All Products
          </Link>
        </div>
      </Layout>
    );
  }

  const relatedProducts = MOCK_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id,
  ).slice(0, 4);

  return (
    <Layout>
      <div
        className="max-w-7xl mx-auto px-4 md:px-8"
        data-ocid="product_detail.page"
      >
        {/* ── Breadcrumb ── */}
        <nav
          className="flex items-center gap-1.5 text-nav text-muted-foreground py-6 md:py-8"
          aria-label="Breadcrumb"
        >
          <Link
            to="/"
            className="hover:text-foreground transition-smooth"
            data-ocid="product_detail.home_link"
          >
            Home
          </Link>
          <ChevronRight size={12} />
          <Link
            to="/products"
            className="hover:text-foreground transition-smooth"
            data-ocid="product_detail.products_link"
          >
            Products
          </Link>
          <ChevronRight size={12} />
          <span className="text-foreground truncate max-w-[180px]">
            {product.name}
          </span>
        </nav>

        {/* ── 2-Col Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-[60%_40%] gap-8 lg:gap-16 pb-20 md:pb-28">
          {/* ── Image Gallery ── */}
          <div
            className="flex flex-col gap-4"
            data-ocid="product_detail.gallery"
          >
            {/* Main Image */}
            <div className="img-zoom aspect-[4/5] bg-muted overflow-hidden">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Strip */}
            {product.images.length > 1 && (
              <div
                className="flex gap-2 overflow-x-auto pb-1"
                style={{ scrollbarWidth: "none" }}
                data-ocid="product_detail.thumbnails"
              >
                {product.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`flex-none w-16 h-20 md:w-20 md:h-24 overflow-hidden border-b-2 transition-smooth ${
                      i === activeImage
                        ? "border-foreground"
                        : "border-transparent opacity-50 hover:opacity-80"
                    }`}
                    aria-label={`View image ${i + 1}`}
                    data-ocid={`product_detail.thumbnail.${i + 1}`}
                  >
                    <img
                      src={img}
                      alt=""
                      loading="lazy"
                      aria-hidden="true"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Product Details (sticky) ── */}
          <div
            className="flex flex-col gap-8 md:sticky md:top-24 md:self-start"
            data-ocid="product_detail.info"
          >
            {/* Category + Name + Price */}
            <div>
              <p className="text-nav text-muted-foreground mb-3 tracking-widest">
                {product.category}
              </p>
              <h1 className="font-display text-2xl md:text-3xl tracking-wide uppercase leading-tight mb-3">
                {product.name}
              </h1>
              <p className="text-xl tracking-wide">${product.price}</p>
            </div>

            {/* Size Selector */}
            <div data-ocid="product_detail.size_selector">
              <div className="flex items-center justify-between mb-3">
                <p className="text-nav tracking-widest">Select Size</p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-nav text-muted-foreground hover:text-foreground transition-smooth underline underline-offset-2"
                  data-ocid="size_guide.open_modal_button"
                >
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => handleSizeSelect(size)}
                    aria-pressed={selectedSize === size}
                    className={`min-w-[48px] h-11 px-3 border text-xs tracking-widest uppercase transition-smooth ${
                      selectedSize === size
                        ? "bg-foreground text-background border-foreground"
                        : "bg-background text-foreground border-foreground hover:bg-foreground hover:text-background"
                    }`}
                    data-ocid={`product_detail.size_button.${size.toLowerCase().replace(/[^a-z0-9]/g, "_")}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p
                  className="text-xs text-destructive mt-2 tracking-wide"
                  role="alert"
                  data-ocid="product_detail.size_error"
                >
                  Please select a size
                </p>
              )}
            </div>

            {/* Add to Cart */}
            <div>
              <button
                type="button"
                onClick={handleAddToCart}
                className={`w-full py-4 text-nav tracking-widest uppercase transition-smooth ${
                  cartState === "added"
                    ? "bg-foreground/70 text-background cursor-default"
                    : "bg-foreground text-background hover:bg-foreground/85"
                }`}
                data-ocid="product_detail.add_to_cart_button"
              >
                {cartState === "added" ? "Added to Cart" : "Add to Cart"}
              </button>

              {cartState === "added" && (
                <p
                  className="text-nav text-center text-muted-foreground mt-2"
                  data-ocid="product_detail.success_state"
                >
                  ✓ Item added to your bag
                </p>
              )}
            </div>

            {/* Description */}
            <div className="pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Composition */}
            <div className="pt-6 border-t border-border">
              <p className="text-nav tracking-widest mb-2">Composition</p>
              <p className="text-sm text-muted-foreground">
                {product.materials}
              </p>
            </div>
          </div>
        </div>

        {/* ── Related Products ── */}
        {relatedProducts.length > 0 && (
          <section
            className="pt-16 md:pt-24 pb-20 border-t border-border"
            data-ocid="product_detail.related_section"
          >
            <h2 className="font-display text-xl md:text-2xl tracking-wide uppercase mb-8 md:mb-12">
              You May Also Like
            </h2>
            <div
              className="flex gap-4 overflow-x-auto pb-4"
              style={{ scrollbarWidth: "none" }}
              data-ocid="product_detail.related_list"
            >
              {relatedProducts.map((p, i) => (
                <RelatedCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ── Size Guide Modal ── */}
      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </Layout>
  );
}
