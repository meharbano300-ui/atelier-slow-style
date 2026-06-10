import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft, ChevronRight, SlidersHorizontal, Grid3X3, LayoutList } from "lucide-react";
import ProductCard from "@/components/site/ProductCard";
import { categoryList, getCategory, products } from "@/lib/products";
import PageHeroSlider from "@/components/site/PageHeroSlider";
import { useState } from "react";
import gown from "@/assets/lux-gown.png";
import heels from "@/assets/lux-heels.png";
import watch from "@/assets/lux-watch.png";
import perfume from "@/assets/lux-perfume.png";
import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";
import p5 from "@/assets/product-5.jpg";
import p6 from "@/assets/product-6.jpg";
import p7 from "@/assets/product-7.jpg";
import p8 from "@/assets/product-8.jpg";

const imagePool = [p1, p2, p3, p4, p5, p6, p7, p8];

const sliderImages: Record<string, string> = {
  women: gown,
  jewelry: watch,
  bags: heels,
  fragrance: perfume,
  watches: watch,
  shoes: heels,
  outerwear: gown,
  "new-arrivals": perfume,
};

const ITEMS_PER_PAGE = 8;

export const Route = createFileRoute("/category/$slug")({
  head: ({ params }) => {
    const cat = getCategory(params.slug);
    return {
      meta: [
        { title: cat ? `${cat.name} of the Maison` : "Category" },
        { name: "description", content: cat?.description ?? "" },
      ],
    };
  },
  loader: ({ params }) => {
    const cat = getCategory(params.slug);
    if (!cat) throw notFound();
    return { cat };
  },
  notFoundComponent: () => (
    <div className="pt-32 text-center max-w-md mx-auto px-6">
      <p className="text-eyebrow text-gold mb-4">404</p>
      <h1 className="text-display text-5xl">This atelier does not exist.</h1>
      <Link to="/categories" className="btn-luxe btn-luxe-hover inline-flex mt-8">All categories</Link>
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="pt-32 text-center max-w-md mx-auto px-6">
      <h1 className="text-display text-4xl">A moment of pause</h1>
      <p className="text-sm text-muted-foreground mt-2">{error.message}</p>
      <button onClick={reset} className="btn-luxe btn-luxe-hover mt-6">Try again</button>
    </div>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { cat } = Route.useLoaderData();
  const [page, setPage] = useState(1);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("default");
  const [otherPage, setOtherPage] = useState(1);

  let list = products.filter((p) =>
    cat.slug === "new-arrivals" ? p.badge : p.category === cat.name
  );

  // Sort
  if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

  // Pad list so pagination always reaches 3 pages
  const needList = ITEMS_PER_PAGE * 3;
  const paddedList = (() => {
    if (list.length === 0) return list;
    const out = [...list];
    let i = 0;
    while (out.length < needList) {
      const p = list[i % list.length];
      // rotate image through pool so duplicates show different art
      const img = imagePool[(out.length) % imagePool.length];
      out.push({ ...p, id: `${p.id}-c${Math.floor(i / list.length) + 1}-${i}`, image: img });
      i++;
    }
    return out.slice(0, needList);
  })();
  const totalPages = list.length === 0 ? 0 : 3;
  const paged = paddedList.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  // Others: 8 upfront, padded with duplicates to reach 3 pages
  const baseOthers = categoryList.filter((c) => c.slug !== cat.slug);
  const OTHERS_PER_PAGE = 8;
  const otherTotalPages = 3;
  const needed = OTHERS_PER_PAGE * otherTotalPages;
  const allOthers = (() => {
    const out = [...baseOthers];
    let i = 0;
    while (out.length < needed) {
      const c = baseOthers[i % baseOthers.length];
      out.push({ ...c, slug: c.slug });
      i++;
    }
    return out.slice(0, needed);
  })();
  const others = allOthers.slice((otherPage - 1) * OTHERS_PER_PAGE, otherPage * OTHERS_PER_PAGE);

  return (
    <div>
      <PageHeroSlider
        variant="spotlight"
        slides={[
          { tag: `Atelier ${cat.name}`, titleTop: "The", titleEm: cat.name, titleBot: "edit.", copy: cat.description, image: sliderImages[cat.slug] ?? gown, cta: { to: "/shop", label: "View in Boutique" } },
          { tag: "Composed Slowly", titleTop: "One of one,", titleEm: "by hand.", copy: "Every piece in this atelier is signed by the master who composed it.", image: sliderImages[cat.slug] ?? gown, cta: { to: "/categories", label: "Explore Ateliers" } },
        ]}
        bgImages={[p1, p2, p3, p4].filter(Boolean) as string[]}
      />



      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-10 pb-24">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-eyebrow text-muted-foreground mb-10" style={{ fontFamily: "var(--font-sans)" }}>
          <Link to="/categories" className="hover:text-gold transition-colors">Categories</Link>
          <ChevronRight size={12} />
          <span className="text-ink">{cat.name}</span>
        </div>

        {/* Header + controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10 pb-6 border-b border-border">
          <div>
            <p className="text-eyebrow text-gold mb-2" style={{ fontFamily: "var(--font-sans)" }}>{list.length} composed pieces</p>
            <h2 className="text-display text-4xl" style={{ fontFamily: "var(--font-display)" }}>The {cat.name} edit.</h2>
          </div>
          <div className="flex items-center gap-4">
            {/* Sort */}
            <div className="flex items-center gap-2 text-eyebrow" style={{ fontFamily: "var(--font-sans)" }}>
              <SlidersHorizontal size={14} className="text-gold" />
              <select
                value={sort}
                onChange={(e) => { setSort(e.target.value); setPage(1); }}
                className="bg-transparent text-sm border border-border px-3 py-2 focus:outline-none focus:border-gold transition-colors cursor-pointer"
              >
                <option value="default">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
            {/* View toggle */}
            <div className="flex border border-border">
              <button
                onClick={() => setView("grid")}
                className={`p-2 transition-colors ${view === "grid" ? "bg-ink text-ivory" : "hover:bg-secondary"}`}
                aria-label="Grid view"
              >
                <Grid3X3 size={14} />
              </button>
              <button
                onClick={() => setView("list")}
                className={`p-2 transition-colors ${view === "list" ? "bg-ink text-ivory" : "hover:bg-secondary"}`}
                aria-label="List view"
              >
                <LayoutList size={14} />
              </button>
            </div>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="py-14 text-center text-muted-foreground">No pieces yet in this atelier.</div>
        ) : view === "grid" ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {paged.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        ) : (
          /* List view */
          <div className="flex flex-col gap-0 border-t border-border">
            {paged.map((p, i) => (
              <Link
                key={p.id}
                to="/product/$id"
                params={{ id: p.id }}
                className="group flex items-center gap-8 py-6 border-b border-border hover:bg-secondary/40 transition-colors px-4 -mx-4 animate-fade-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="w-24 h-28 shrink-0 overflow-hidden bg-secondary">
                  <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-eyebrow text-gold text-[0.6rem] tracking-[0.2em] uppercase mb-1" style={{ fontFamily: "var(--font-sans)" }}>{p.category}</p>
                  <h3 className="text-display text-2xl group-hover:text-gold transition-colors" style={{ fontFamily: "var(--font-display)" }}>{p.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1" style={{ fontFamily: "var(--font-sans)" }}>{p.tagline}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-display text-2xl" style={{ fontFamily: "var(--font-display)" }}>${p.price.toLocaleString()}</p>
                  {p.oldPrice && <p className="text-sm text-muted-foreground line-through" style={{ fontFamily: "var(--font-sans)" }}>${p.oldPrice.toLocaleString()}</p>}
                </div>
                <ArrowRight size={16} className="text-gold opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-16 flex items-center justify-center gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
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
                  page === i + 1
                    ? "bg-ink text-ivory border-ink"
                    : "border-border hover:border-gold hover:text-gold"
                }`}
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              aria-label="Next page"
              className="w-11 h-11 flex items-center justify-center border border-border hover:border-gold hover:text-gold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </section>

      {/* Others, single selected image improved with ecommerce context */}
      <section className="bg-secondary/40 py-12">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <p className="text-eyebrow text-gold mb-2" style={{ fontFamily: "var(--font-sans)" }}>Continue your journey</p>
          <h2 className="text-display text-4xl mb-10" style={{ fontFamily: "var(--font-display)" }}>Other ateliers of the Maison.</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {others.map((c, i) => {
              const count = products.filter((p) => p.category === c.name).length;
              return (
                <Link
                  key={`${c.slug}-${(otherPage - 1) * 8 + i}`}
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  className="group block relative overflow-hidden animate-fade-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img src={c.image} alt={c.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1400ms]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                    <span className="absolute top-0 right-0 w-8 h-px bg-gold" />
                    <span className="absolute top-0 right-0 w-px h-8 bg-gold" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 text-ivory">
                      <p className="text-eyebrow text-gold text-[0.6rem] tracking-[0.2em] mb-2" style={{ fontFamily: "var(--font-sans)" }}>{count} pieces</p>
                      <p className="text-display text-2xl" style={{ fontFamily: "var(--font-display)" }}>{c.name}</p>
                      <p className="text-xs text-ivory/60 mt-1" style={{ fontFamily: "var(--font-sans)" }}>{c.tagline}</p>
                      <span className="mt-4 inline-flex items-center gap-2 text-eyebrow text-gold text-[0.65rem] tracking-[0.15em] opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500" style={{ fontFamily: "var(--font-sans)" }}>
                        Enter atelier <ArrowRight size={11} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {otherTotalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              <button
                onClick={() => setOtherPage((p) => Math.max(1, p - 1))}
                disabled={otherPage === 1}
                aria-label="Previous page"
                className="w-11 h-11 flex items-center justify-center border border-border hover:border-gold hover:text-gold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ArrowLeft size={16} />
              </button>
              {Array.from({ length: otherTotalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setOtherPage(i + 1)}
                  className={`w-11 h-11 text-eyebrow text-sm transition-all border ${
                    otherPage === i + 1 ? "bg-ink text-ivory border-ink" : "border-border hover:border-gold hover:text-gold"
                  }`}
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setOtherPage((p) => Math.min(otherTotalPages, p + 1))}
                disabled={otherPage === otherTotalPages}
                aria-label="Next page"
                className="w-11 h-11 flex items-center justify-center border border-border hover:border-gold hover:text-gold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
