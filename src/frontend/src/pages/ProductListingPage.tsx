import { Layout } from "@/components/Layout";
import { MOCK_PRODUCTS } from "@/data/products";
import type { Product } from "@/types/product";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Filter categories ────────────────────────────────────────────────────────
type FilterKey = "ALL" | "Women" | "Men" | "Kids" | "Sale";

const FILTERS: { label: string; value: FilterKey }[] = [
  { label: "ALL", value: "ALL" },
  { label: "WOMEN", value: "Women" },
  { label: "MEN", value: "Men" },
  { label: "KIDS", value: "Kids" },
  { label: "SALE", value: "Sale" },
];

// ─── Skeleton card ────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] bg-muted" />
      <div className="mt-3 h-3 bg-muted w-3/4" />
      <div className="mt-2 h-3 bg-muted w-1/4" />
    </div>
  );
}

// ─── Product card with image swap / zoom ──────────────────────────────────────
function ProductCard({ product, index }: { product: Product; index: number }) {
  const hasSecondImage = product.images.length >= 2;
  const cardRef = useRef<HTMLAnchorElement>(null);

  // Staggered fade-in-up via inline style so each card has its own delay
  const delay = `${index * 0.05}s`;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    // Use rAF so the initial paint captures opacity:0 before we add is-visible
    const raf = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => {
        el.classList.add("is-visible");
      });
      return () => cancelAnimationFrame(raf2);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <Link
      ref={cardRef}
      to="/products/$id"
      params={{ id: String(product.id) }}
      className="group block fade-in-up"
      style={{ transitionDelay: delay }}
      data-ocid={`products.item.${index + 1}`}
      aria-label={`${product.name} — $${product.price}`}
    >
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        {/* Primary image */}
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className={[
            "absolute inset-0 w-full h-full object-cover",
            hasSecondImage
              ? "transition-opacity duration-500 ease-in-out group-hover:opacity-0"
              : "transition-transform duration-700 ease-out group-hover:scale-[1.03]",
          ].join(" ")}
        />
        {/* Secondary image (swap) */}
        {hasSecondImage && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate view`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Product info — minimal */}
      <div className="mt-3">
        <p className="text-xs tracking-widest uppercase text-foreground truncate">
          {product.name}
        </p>
        <p className="mt-1 text-sm text-[#777777]">${product.price}</p>
      </div>
    </Link>
  );
}

// Static keys for skeleton cards - avoids index-as-key lint warning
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
  "s12",
] as const;

// ─── Main page ────────────────────────────────────────────────────────────────
export default function ProductListingPage() {
  // TanStack Router search params — category is optional string
  const rawSearch = useSearch({ strict: false }) as Record<string, unknown>;
  const categoryParam = (rawSearch?.category as string | undefined) ?? "ALL";
  const activeFilter: FilterKey = (
    ["ALL", "Women", "Men", "Kids", "Sale"] as FilterKey[]
  ).includes(categoryParam as FilterKey)
    ? (categoryParam as FilterKey)
    : "ALL";

  const navigate = useNavigate();

  // Simulate brief loading state (imagery loads async)
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  // Filter products
  const filtered: Product[] =
    activeFilter === "ALL"
      ? MOCK_PRODUCTS
      : MOCK_PRODUCTS.filter((p) => p.category === activeFilter);

  const handleFilter = useCallback(
    (value: FilterKey) => {
      navigate({
        to: "/products",
        search: value === "ALL" ? {} : { category: value },
      });
    },
    [navigate],
  );

  // Page heading
  const heading = activeFilter === "ALL" ? "ALL" : activeFilter.toUpperCase();

  return (
    <Layout>
      <div
        className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-12 md:py-20"
        data-ocid="products.page"
      >
        {/* ── Page heading ── */}
        <div className="mb-8 md:mb-12">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-wide">
            {heading}
          </h1>
          {!isLoading && (
            <p className="mt-2 text-xs tracking-widest uppercase text-[#777777]">
              {filtered.length} {filtered.length === 1 ? "ITEM" : "ITEMS"}
            </p>
          )}
        </div>

        {/* ── Filter bar ── */}
        <div
          className="flex flex-wrap gap-2 mb-10 md:mb-14"
          aria-label="Filter by category"
          data-ocid="products.filter.tab"
        >
          {FILTERS.map(({ label, value }) => {
            const isActive = activeFilter === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => handleFilter(value)}
                className={[
                  "px-5 py-2 text-xs tracking-widest uppercase border transition-colors duration-200 cursor-pointer",
                  isActive
                    ? "bg-foreground text-background border-foreground"
                    : "bg-background text-foreground border-foreground hover:bg-muted",
                ].join(" ")}
                aria-pressed={isActive}
                data-ocid={`products.filter.${value.toLowerCase()}`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* ── Grid / Loading / Empty ── */}
        {isLoading ? (
          /* Skeleton grid */
          <div
            className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14"
            aria-label="Loading products"
            data-ocid="products.loading_state"
          >
            {SKELETON_KEYS.map((k) => (
              <SkeletonCard key={k} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          /* Empty state */
          <div
            className="flex flex-col items-center justify-center py-32 text-center"
            data-ocid="products.empty_state"
          >
            <p className="font-display text-2xl md:text-3xl tracking-wide mb-4">
              No Items Found
            </p>
            <p className="text-xs tracking-widest uppercase text-[#777777] mb-8">
              There are no products in this category
            </p>
            <button
              type="button"
              onClick={() => handleFilter("ALL")}
              className="px-8 py-3 text-xs tracking-widest uppercase border border-foreground hover:bg-foreground hover:text-background transition-colors duration-200"
              data-ocid="products.empty_state.show_all_button"
            >
              View All
            </button>
          </div>
        ) : (
          /* Product grid */
          <div
            className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14"
            data-ocid="products.list"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
