import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Filter, LayoutGrid, SlidersHorizontal, Sparkles, X, Scissors, Gem, Award, ArrowLeft, ArrowRight } from "lucide-react";
import ProductCard from "@/components/site/ProductCard";
import { categories, colors, products } from "@/lib/products";
import { z } from "zod";
import HeroSlider from "@/components/site/HeroSlider";
import bg1 from "@/assets/hero-1.jpg";
import bg2 from "@/assets/hero-2.jpg";
import bg3 from "@/assets/hero-3.jpg";
import lookGown from "@/assets/lux-gown.png";
import lookHeels from "@/assets/lux-heels.png";
import lookWatch from "@/assets/lux-watch.png";
import lookPerfume from "@/assets/lux-perfume.png";

const search = z.object({
  c: z.string().optional(),
  color: z.string().optional(),
  sort: z.enum(["featured", "low", "high", "rating"]).optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "The Boutique, Maison Vera" },
      { name: "description", content: "Discover the full house collection: couture, jewelry, leather, watches and fragrance." },
    ],
  }),
  component: Shop,
});

function Shop() {
  const sp = Route.useSearch();
  const nav = useNavigate({ from: "/shop" });
  const [openFilters, setOpenFilters] = useState(false);
  const [page, setPage] = useState(1);
  const PER_PAGE = 16;

  const category = sp.c ?? "All";
  const color = sp.color ?? "All";
  const sort = sp.sort ?? "featured";

  // duplicate product pool so we always have enough images to show
  const pool = useMemo(() => {
    const copies = 3; // ensures at least 8 per filter after slicing
    return Array.from({ length: copies }).flatMap((_, k) =>
      products.map((p) => ({ ...p, _key: `${p.id}-v${k + 1}` }))
    );
  }, []);

  const filtered = useMemo(() => {
    let list = pool.filter((p) =>
      (category === "All" || p.category === category) &&
      (color === "All" || p.color === color)
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, color, sort, pool]);

  useEffect(() => { setPage(1); }, [category, color, sort]);

  const totalPages = Math.min(3, Math.max(1, Math.ceil(filtered.length / PER_PAGE)));
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const update = (patch: Partial<typeof sp>) => nav({ search: (s: any) => ({ ...s, ...patch }) });

  return (
    <div>
      <HeroSlider
        slides={[
          {
            tag: `The Boutique ${filtered.length} pieces`,
            titleTop: "The entire",
            titleEm: "house,",
            titleBot: "selected.",
            copy: "Every piece is one of an edition, composed by hand in our European ateliers and signed by its master.",
            cta: { to: "/shop", label: "Browse Pieces" },
            accent: "House Selection",
            image: bg1,
          },
          {
            tag: "Haute Horlogerie Genève",
            titleTop: "Time set in",
            titleEm: "gold.",
            copy: "Self winding chronographs, signed by the Maître of the Geneva atelier.",
            cta: { to: "/shop", label: "Shop Watches" },
            accent: "Geneva Atelier",
            image: bg3,
          },
          {
            tag: "Maroquinerie Paris",
            titleTop: "Polished calfskin,",
            titleEm: "soled in gold.",
            copy: "Hand lasted in Paris. Lined with gilded leather, signed by a single artisan.",
            cta: { to: "/shop", label: "Shop Leather" },
            accent: "Paris Workshop",
            image: bg2,
          },
        ]}
      />


      {/* Category filter strip */}
      <section className="bg-ivory border-b border-border py-8">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-wrap gap-2 justify-center">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => update({ c: c === "All" ? undefined : c })}
              className={`text-eyebrow px-4 py-2 border transition-all duration-300 ${
                category === c
                  ? "bg-ink text-ivory border-ink"
                  : "border-border hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Toolbar */}
      <div className="sticky top-20 z-30 bg-ivory/85 backdrop-blur-xl border-b border-border">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 h-14 flex items-center justify-between gap-4">
          <button
            onClick={() => setOpenFilters((v) => !v)}
            className="flex items-center gap-2 text-eyebrow"
          >
            <SlidersHorizontal size={14} /> Filters
          </button>
          <div className="flex items-center gap-2 text-eyebrow">
            <span className="hidden md:inline text-muted-foreground">Sort</span>
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => update({ sort: e.target.value as any })}
                className="appearance-none bg-transparent pr-6 text-eyebrow focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="low">Price Low to High</option>
                <option value="high">Price High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <ChevronDown size={12} className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            <LayoutGrid size={14} className="ml-3 hidden md:block" />
          </div>
        </div>

        {openFilters && (
          <div className="border-t border-border bg-ivory animate-fade-in">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-6 grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-eyebrow text-muted-foreground mb-3">Color</p>
                <div className="flex flex-wrap gap-2">
                  {["All", ...colors].map((c) => (
                    <button
                      key={c}
                      onClick={() => update({ color: c === "All" ? undefined : c })}
                      className={`text-eyebrow px-3 py-1.5 border transition-all ${
                        color === c ? "bg-ink text-ivory border-ink" : "border-border hover:border-ink"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex md:justify-end items-end">
                <button
                  onClick={() => nav({ search: {} as any })}
                  className="text-eyebrow flex items-center gap-1.5 hover:text-gold"
                >
                  <X size={12} /> Clear All
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Grid, 16 boxed images per page, paginated */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-32">
            <Filter size={32} className="mx-auto text-muted-foreground mb-4" strokeWidth={1} />
            <p className="text-display text-3xl">No pieces match your selection.</p>
            <button onClick={() => nav({ search: {} as any })} className="mt-6 btn-ghost-luxe">Reset Filters</button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {paged.map((p, i) => (
                <ProductCard key={p._key} product={p} index={i} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-16 flex items-center justify-center gap-2 flex-wrap">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  aria-label="Previous page"
                  className="w-11 h-11 flex items-center justify-center border border-border hover:border-gold hover:text-gold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ArrowLeft size={16} />
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`w-11 h-11 text-eyebrow text-sm transition-all border ${
                      page === i + 1 ? "bg-ink text-ivory border-ink" : "border-border hover:border-gold hover:text-gold"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  aria-label="Next page"
                  className="w-11 h-11 flex items-center justify-center border border-border hover:border-gold hover:text-gold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Luxury Styling, editorial */}
      <section className="bg-ink text-ivory py-12 lg:py-14 relative overflow-hidden">
        <div aria-hidden className="absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-gold/10 blur-[160px]" />
        <div aria-hidden className="absolute -bottom-40 -right-20 w-[420px] h-[420px] rounded-full bg-gold/10 blur-[180px]" />
        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-eyebrow text-gold mb-3 flex items-center gap-3" style={{ fontFamily: "var(--font-sans)" }}>
                <span className="h-px w-12 bg-gold" /> Luxury Styling
              </p>
              <h2 className="text-display text-4xl md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
                Composed by the <em className="not-italic italic text-gold">house stylist.</em>
              </h2>
            </div>
            <p className="text-sm md:text-base text-ivory/70 max-w-md leading-relaxed" style={{ fontFamily: "var(--font-sans)" }}>
              Curated edits drawn from across the ateliers, silhouettes, scents and signatures composed into a singular wardrobe.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { img: lookGown, label: "The Émeraude", sub: "Couture Look 01", Ic: Scissors },
              { img: lookHeels, label: "Noir & Or", sub: "Evening Look 02", Ic: Sparkles },
              { img: lookWatch, label: "Heritage", sub: "Daytime Look 03", Ic: Award },
              { img: lookPerfume, label: "Le Sillage", sub: "Signature Scent", Ic: Gem },
            ].map((l, i) => (
              <Link
                key={i}
                to="/shop"
                className="group relative bg-ivory text-ink overflow-hidden border border-ivory/10 hover:border-gold transition-all duration-500 animate-fade-up"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                  <img src={l.img} alt={l.label} loading="lazy" className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-[1200ms]" />
                  <span className="absolute top-0 left-0 w-8 h-px bg-gold" />
                  <span className="absolute top-0 left-0 w-px h-8 bg-gold" />
                </div>
                <div className="p-5 border-t border-border">
                  <p className="text-eyebrow text-gold flex items-center gap-2 mb-1" style={{ fontFamily: "var(--font-sans)" }}>
                    <l.Ic size={11} /> {l.sub}
                  </p>
                  <p className="text-display text-xl" style={{ fontFamily: "var(--font-display)" }}>{l.label}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
