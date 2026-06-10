import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Clock, Sparkles, Send, User, MessageSquare, FileText, ArrowRight, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import h1 from "@/assets/hero-1.jpg";
import h2 from "@/assets/hero-2.jpg";
import h3 from "@/assets/hero-3.jpg";
import m1 from "@/assets/moment-1.jpg";
import m2 from "@/assets/moment-2.jpg";
import m3 from "@/assets/moment-3.jpg";
import about from "@/assets/about-hero.jpg";
import story from "@/assets/story.jpg";
import PageHeroSlider from "@/components/site/PageHeroSlider";
import { boutiques } from "./boutique.$slug";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact the Concierge" },
      { name: "description", content: "Speak with the Maison Vera concierge in Milan, Geneva or Paris." },
    ],
  }),
  component: Contact,
});

const extraMaison = [
  { img: m1, label: "Atelier Florence" },
  { img: m2, label: "Salon Vienna" },
  { img: m3, label: "Showroom Madrid" },
  { img: story, label: "Workshop Lyon" },
  { img: about, label: "Salon Munich" },
  { img: h1, label: "Boutique Seoul" },
  { img: h2, label: "Boutique Shanghai" },
  { img: h3, label: "Boutique Singapore" },
];

function Contact() {
  const [sending, setSending] = useState(false);
  const [page, setPage] = useState(1);
  const perPage = 8;

  const allBoutiques = boutiques;
  const totalPages = 3;
  const baseCombined: Array<{ slug?: string; img: string; label: string; address?: string }> = [
    ...allBoutiques.map((b) => ({ slug: b.slug, img: b.hero, label: b.city, address: b.address })),
    ...extraMaison.map((e) => ({ img: e.img, label: e.label })),
  ];
  const combined = (() => {
    const need = perPage * totalPages;
    const out = [...baseCombined];
    let i = 0;
    while (out.length < need) {
      out.push({ ...baseCombined[i % baseCombined.length] });
      i++;
    }
    return out.slice(0, need);
  })();
  const pageItems = combined.slice((page - 1) * perPage, page * perPage);
  const topItems = pageItems.slice(0, 4);
  const bottomItems = pageItems.slice(4, 8);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Your message has reached the atelier. We will write back shortly.");
      (e.target as HTMLFormElement).reset();
    }, 900);
  };

  return (
    <div>
      <PageHeroSlider
        variant="minimal"
        bgImages={[h1, h2, h3, m1, m2, m3]}
        slides={[
          { tag: "Concierge Open Daily", titleTop: "Speak with the", titleEm: "Maison", titleBot: "directly.", copy: "Our private concierge answers within one working day, in five languages, from Milan, Geneva and Paris." },
          { tag: "Atelier Appointments", titleTop: "A private", titleEm: "viewing,", titleBot: "by request.", copy: "Reserve a candlelit appointment inside the Milanese house, or schedule a visit to our salons." },
        ]}
      />

      {/* ============ FORM SECTION, equal heights, left form, right styled image ============ */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">
          {/* LEFT, Form */}
          <div className="bg-ivory border border-border p-8 lg:p-12 flex flex-col h-full relative">
            <span aria-hidden className="absolute top-4 left-4 w-12 h-px bg-gold" />
            <span aria-hidden className="absolute top-4 left-4 w-px h-12 bg-gold" />
            <span aria-hidden className="absolute bottom-4 right-4 w-12 h-px bg-gold" />
            <span aria-hidden className="absolute bottom-4 right-4 w-px h-12 bg-gold" />

            <p className="text-eyebrow text-gold mb-4 flex items-center gap-3"><Sparkles size={12} /> Write to us</p>
            <h2 className="text-display text-4xl lg:text-5xl mb-3">A note to the atelier.</h2>
            <p className="text-muted-foreground mb-8">Our private concierge answers within one working day, in five languages.</p>

            <form onSubmit={onSubmit} className="flex-1 flex flex-col gap-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="text-eyebrow text-muted-foreground mb-2 flex items-center gap-2"><User size={11} /> Name</label>
                  <input required placeholder="Jane Doe" className="w-full bg-background border border-border focus:border-gold px-4 py-3 outline-none transition-colors text-sm" />
                </div>
                <div>
                  <label className="text-eyebrow text-muted-foreground mb-2 flex items-center gap-2"><Mail size={11} /> Email</label>
                  <input type="email" required placeholder="jane@example.com" className="w-full bg-background border border-border focus:border-gold px-4 py-3 outline-none transition-colors text-sm" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="text-eyebrow text-muted-foreground mb-2 flex items-center gap-2"><Phone size={11} /> Phone</label>
                  <input type="tel" placeholder="+39 02 0000 000" className="w-full bg-background border border-border focus:border-gold px-4 py-3 outline-none transition-colors text-sm" />
                </div>
                <div>
                  <label className="text-eyebrow text-muted-foreground mb-2 flex items-center gap-2"><FileText size={11} /> Subject</label>
                  <select className="w-full bg-background border border-border focus:border-gold px-4 py-3 outline-none transition-colors text-sm">
                    <option>Private appointment</option>
                    <option>Bespoke order</option>
                    <option>Concierge enquiry</option>
                    <option>Press</option>
                  </select>
                </div>
              </div>
              <div className="flex-1 flex flex-col">
                <label className="text-eyebrow text-muted-foreground mb-2 flex items-center gap-2"><MessageSquare size={11} /> Message</label>
                <textarea required rows={6} placeholder="Tell us how we may help…" className="w-full flex-1 bg-background border border-border focus:border-gold px-4 py-3 outline-none transition-colors resize-none text-sm min-h-[140px]" />
              </div>
              <div className="flex items-center justify-between gap-4 pt-2">
                <p className="text-[0.65rem] text-muted-foreground">By writing to us you accept our privacy promise.</p>
                <button disabled={sending} className="btn-luxe btn-luxe-hover">
                  <Send size={12} /> {sending ? "Sending" : "Send to the Maison"}
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT, Image + info, equal height */}
          <div className="flex flex-col gap-6 h-full">
            {/* Styled image with frame + corners */}
            <div className="relative flex-1 min-h-[300px] border border-border overflow-hidden group">
              <img src={h1} alt="Maison Vera Boutique" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1600ms]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              {/* gold frame corners */}
              <span aria-hidden className="absolute top-4 right-4 w-12 h-px bg-gold" />
              <span aria-hidden className="absolute top-4 right-4 w-px h-12 bg-gold" />
              <span aria-hidden className="absolute bottom-4 left-4 w-12 h-px bg-gold" />
              <span aria-hidden className="absolute bottom-4 left-4 w-px h-12 bg-gold" />
              {/* floating tag */}
              <div className="absolute top-6 left-6 inline-flex items-center gap-2 bg-ivory/90 backdrop-blur text-ink text-eyebrow px-4 py-2">
                <Sparkles size={11} className="text-gold" /> Milan Atelier
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-eyebrow text-gold mb-2">Visit us</p>
                <p className="text-display text-3xl text-ivory">Via Monte Napoleone 12</p>
              </div>
            </div>
            {/* Info grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { Ic: MapPin, t: "Atelier Milano", d: "Via Monte Napoleone 12, Milan" },
                { Ic: Phone, t: "Concierge", d: "+39 02 7600 1908" },
                { Ic: Mail, t: "Email", d: "concierge@maisonvera.com" },
                { Ic: Clock, t: "Hours", d: "Mon to Sat 10 to 19" },
              ].map((i) => (
                <div key={i.t} className="border border-border bg-ivory p-5">
                  <i.Ic size={18} className="text-gold mb-3" strokeWidth={1.4} />
                  <p className="text-display text-lg">{i.t}</p>
                  <p className="text-xs text-muted-foreground mt-1">{i.d}</p>
                </div>
              ))}
            </div>
            {/* Empty styled accent block */}
            <div className="border border-dashed border-gold/50 bg-gradient-to-br from-emerald/5 to-gold/5 p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gold/15 flex items-center justify-center">
                <Sparkles size={18} className="text-gold" />
              </div>
              <div>
                <p className="text-display text-xl">Bespoke Concierge</p>
                <p className="text-xs text-muted-foreground mt-1">Reach a master directly response under 1 working day.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ VISIT THE MAISON, 4 + 4 clickable, with pagination ============ */}
      <section className="bg-ink text-ivory py-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <p className="text-eyebrow text-gold mb-4 text-center">Our boutiques</p>
          <h2 className="text-display text-5xl md:text-6xl text-center mb-14">Visit the Maison.</h2>

          {/* Row 1, 4 images */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mb-6 lg:mb-8">
            {topItems.map((b, i) => (
              <BoutiqueCard key={`t-${page}-${i}`} item={b} index={i} />
            ))}
          </div>
          {/* Row 2, 4 images */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {bottomItems.map((b, i) => (
              <BoutiqueCard key={`b-${page}-${i}`} item={b} index={i + 4} />
            ))}
          </div>

          {/* Pagination, sits before footer */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 mt-14 pt-8 border-t border-ivory/15">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-10 h-10 border border-ivory/30 flex items-center justify-center disabled:opacity-30 hover:border-gold hover:text-gold transition"
                aria-label="Previous"
              >
                <ArrowLeft size={14} />
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-10 h-10 text-eyebrow transition ${
                    page === i + 1
                      ? "bg-gold text-ink border border-gold"
                      : "border border-ivory/30 hover:border-gold hover:text-gold"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="w-10 h-10 border border-ivory/30 flex items-center justify-center disabled:opacity-30 hover:border-gold hover:text-gold transition"
                aria-label="Next"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function BoutiqueCard({
  item,
  index,
}: {
  item: { slug?: string; img: string; label: string; address?: string };
  index: number;
}) {
  const inner = (
    <figure className="group relative overflow-hidden bg-ivory/5 border border-ivory/10 hover:border-gold/60 transition-all duration-500">
      <div className="aspect-[4/5] overflow-hidden">
        <img src={item.img} alt={item.label} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1600ms]" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-90 group-hover:opacity-100 transition" />
      <span className="absolute top-3 left-3 w-6 h-px bg-gold opacity-0 group-hover:opacity-100 transition" />
      <span className="absolute top-3 left-3 w-px h-6 bg-gold opacity-0 group-hover:opacity-100 transition" />
      <figcaption className="absolute bottom-0 left-0 right-0 p-5">
        <p className="text-eyebrow text-gold mb-1">{String(index + 1).padStart(2, "0")} Salon</p>
        <p className="text-display text-2xl text-ivory">{item.label}</p>
        {item.address && <p className="text-xs text-ivory/70 mt-1 line-clamp-1">{item.address}</p>}
        {item.slug && (
          <span className="mt-3 inline-flex items-center gap-2 text-eyebrow text-ivory translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            View detail <ArrowRight size={12} />
          </span>
        )}
      </figcaption>
    </figure>
  );

  if (item.slug) {
    return (
      <Link to="/boutique/$slug" params={{ slug: item.slug }} className="block">
        {inner}
      </Link>
    );
  }
  return inner;
}
