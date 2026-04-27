import { Layout } from "@/components/Layout";
import { FEATURED_PRODUCTS } from "@/data/products";
import {
  useElementAnimation,
  useScrollAnimation,
} from "@/hooks/useScrollAnimation";
import type { Product } from "@/types/product";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

// ─── Product Card ─────────────────────────────────────────────────────────────

interface ProductCardProps {
  product: Product;
  index: number;
}

function ProductCard({ product, index }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const hasSecond = product.images.length > 1;

  return (
    <Link
      to="/products/$id"
      params={{ id: String(product.id) }}
      className="group block fade-in-up"
      data-ocid={`featured.item.${index + 1}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image container */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
        {/* Primary image */}
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
          style={{
            opacity: hasSecond && hovered ? 0 : 1,
            transform: !hasSecond && hovered ? "scale(1.05)" : "scale(1)",
          }}
        />
        {/* Secondary image */}
        {hasSecond && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
            style={{ opacity: hovered ? 1 : 0 }}
          />
        )}
      </div>

      {/* Product info */}
      <div className="pt-3 pb-1 space-y-1">
        <p className="text-nav text-foreground tracking-wide">
          {product.name.toUpperCase()}
        </p>
        <p className="font-body text-sm" style={{ color: "#777777" }}>
          ${product.price}
        </p>
      </div>
    </Link>
  );
}

// ─── Category Card ────────────────────────────────────────────────────────────

interface CategoryCardProps {
  label: string;
  image: string;
  index: number;
}

function CategoryCard({ label, image, index }: CategoryCardProps) {
  return (
    <Link
      to="/products"
      search={{ category: label }}
      className="group block relative overflow-hidden cursor-pointer fade-in-up"
      style={{ aspectRatio: "3/4" }}
      data-ocid={`category.item.${index + 1}`}
    >
      <img
        src={image}
        alt={label}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
      />
      {/* Subtle bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      {/* Category label */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <span className="font-display italic text-2xl md:text-3xl text-white tracking-wide">
          {label}
        </span>
      </div>
    </Link>
  );
}

// ─── Homepage ─────────────────────────────────────────────────────────────────

const CATEGORIES_DATA: CategoryCardProps[] = [
  {
    label: "Women",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop",
    index: 0,
  },
  {
    label: "Men",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop",
    index: 1,
  },
  {
    label: "Kids",
    image:
      "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=800&auto=format&fit=crop",
    index: 2,
  },
];

// Show first 6 featured products
const DISPLAY_FEATURED = FEATURED_PRODUCTS.slice(0, 6);

export default function HomePage() {
  const heroRef = useElementAnimation<HTMLDivElement>();
  const categoriesRef = useScrollAnimation<HTMLElement>();
  const editorialRef = useElementAnimation<HTMLElement>();
  const featuredRef = useScrollAnimation<HTMLElement>();

  return (
    <Layout>
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section
        className="relative w-full overflow-hidden"
        style={{ height: "100vh" }}
        data-ocid="home.hero.section"
      >
        <img
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&auto=format&fit=crop"
          alt="New Collection — MAISON SS25"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(0,0,0,0.20)" }}
        />

        {/* Hero content */}
        <div
          ref={heroRef}
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 fade-in-up"
        >
          <p className="text-white/80 font-body uppercase tracking-[0.3em] text-xs mb-4">
            MAISON SS25
          </p>
          <h1 className="font-display italic text-white text-5xl md:text-7xl lg:text-8xl tracking-widest uppercase mb-8 leading-tight">
            New Collection
          </h1>
          <Link
            to="/products"
            className="inline-block font-body uppercase tracking-[0.2em] text-xs text-white border border-white/80 px-10 py-3.5 hover:bg-white hover:text-foreground transition-smooth"
            data-ocid="home.hero.explore_button"
          >
            Explore Now
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 opacity-60">
          <span className="font-body text-white uppercase tracking-[0.2em] text-[10px]">
            Scroll
          </span>
          <div className="w-px h-10 bg-white/60 animate-pulse" />
        </div>
      </section>

      {/* ── Category Section ──────────────────────────────────────────────── */}
      <section
        ref={categoriesRef}
        className="section-padding bg-background"
        data-ocid="home.categories.section"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Section heading */}
          <div className="mb-10 md:mb-14 fade-in-up">
            <p className="font-body text-muted-foreground uppercase tracking-[0.25em] text-xs mb-2">
              Discover
            </p>
            <h2 className="font-display italic text-3xl md:text-4xl tracking-wide">
              Shop by Category
            </h2>
          </div>

          {/* 3-col grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {CATEGORIES_DATA.map((cat, i) => (
              <CategoryCard key={cat.label} {...cat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Editorial Banner ──────────────────────────────────────────────── */}
      <section
        ref={editorialRef}
        className="relative w-full overflow-hidden fade-in-up"
        style={{ height: "clamp(280px, 40vw, 600px)" }}
        data-ocid="home.editorial.section"
      >
        <img
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&auto=format&fit=crop"
          alt="The Art of Dressing — editorial fashion"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        {/* Right-side gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/55 via-black/10 to-transparent" />

        {/* Text — right side */}
        <div className="relative z-10 h-full flex items-center justify-end px-8 md:px-16 lg:px-24">
          <div className="text-right max-w-sm md:max-w-md">
            <h2 className="font-display italic text-white text-3xl md:text-5xl lg:text-6xl leading-tight tracking-wide">
              The Art of
              <br />
              Dressing
            </h2>
            <Link
              to="/products"
              className="inline-block mt-6 font-body uppercase tracking-[0.2em] text-xs text-white border-b border-white/70 pb-0.5 hover:border-white transition-smooth"
              data-ocid="home.editorial.shop_link"
            >
              View All
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────────────────────── */}
      <section
        ref={featuredRef}
        className="section-padding bg-background"
        data-ocid="home.featured.section"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Section heading */}
          <div className="mb-10 md:mb-14 flex items-end justify-between fade-in-up">
            <div>
              <p className="font-body text-muted-foreground uppercase tracking-[0.25em] text-xs mb-2">
                Curated for You
              </p>
              <h2 className="font-display italic text-3xl md:text-4xl tracking-wide">
                Featured
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden md:inline-block font-body uppercase tracking-[0.15em] text-xs border-b border-foreground pb-0.5 hover:opacity-50 transition-smooth"
              data-ocid="home.featured.view_all_link"
            >
              View All
            </Link>
          </div>

          {/* Product grid: 4-col desktop, 2-col tablet, 1-col mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
            {DISPLAY_FEATURED.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          {/* Mobile "view all" CTA */}
          <div className="mt-12 text-center md:hidden fade-in-up">
            <Link
              to="/products"
              className="inline-block font-body uppercase tracking-[0.15em] text-xs border-b border-foreground pb-0.5 hover:opacity-50 transition-smooth"
              data-ocid="home.featured.view_all_mobile_link"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* ── Newsletter Strip ──────────────────────────────────────────────── */}
      <section
        className="section-padding"
        style={{ background: "#F7F7F5" }}
        data-ocid="home.newsletter.section"
      >
        <div className="max-w-xl mx-auto px-4 text-center">
          <p className="font-body uppercase tracking-[0.25em] text-xs text-muted-foreground mb-3">
            Stay Informed
          </p>
          <h2 className="font-display italic text-2xl md:text-3xl mb-6 tracking-wide">
            Join the Inner Circle
          </h2>
          <p className="font-body text-sm text-muted-foreground mb-8 leading-relaxed">
            Be the first to know about new arrivals, exclusive offers, and
            editorial content.
          </p>
          <form
            className="flex gap-0 border border-foreground"
            onSubmit={(e) => e.preventDefault()}
            data-ocid="home.newsletter.form"
          >
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Email address for newsletter"
              className="flex-1 px-4 py-3 bg-transparent font-body text-sm placeholder:text-muted-foreground focus:outline-none"
              data-ocid="home.newsletter.input"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-foreground text-background font-body uppercase tracking-[0.15em] text-xs hover:opacity-70 transition-smooth shrink-0"
              data-ocid="home.newsletter.submit_button"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
}
