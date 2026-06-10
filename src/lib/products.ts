import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";
import p5 from "@/assets/product-5.jpg";
import p6 from "@/assets/product-6.jpg";
import p7 from "@/assets/product-7.jpg";
import p8 from "@/assets/product-8.jpg";
import catWomen from "@/assets/cat-women.jpg";
import catJewelry from "@/assets/cat-jewelry.jpg";
import catBags from "@/assets/cat-bags.jpg";
import catWatches from "@/assets/cat-watches.jpg";
import catFragrance from "@/assets/cat-fragrance.jpg";
import catShoes from "@/assets/cat-shoes.jpg";
import catOuterwear from "@/assets/cat-outerwear.jpg";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  category: "Women" | "Jewelry" | "Bags" | "Watches" | "Fragrance" | "Outerwear" | "Shoes" | "New Arrivals";
  color: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  description: string;
  details: string[];
  sizes?: string[];
};

export const products: Product[] = [
  {
    id: "emerald-silk-gown",
    name: "Emeraude Silk Gown",
    tagline: "Hand draped Italian silk",
    category: "Women",
    color: "Emerald",
    price: 2480,
    oldPrice: 2980,
    rating: 4.9,
    reviews: 128,
    image: p1,
    badge: "New Season",
    description: "An hour glass gown sculpted from pure mulberry silk, finished with bias cut godets and a whispering train.",
    details: ["100 percent mulberry silk", "Couture cut bias panels", "Atelier hand finished hem", "Made in Milan"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "aurelia-diamond-bracelet",
    name: "Aurelia Diamond Bracelet",
    tagline: "18k gold with natural diamond",
    category: "Jewelry",
    color: "Gold",
    price: 6850,
    rating: 5.0,
    reviews: 64,
    image: p2,
    badge: "Maison Exclusive",
    description: "A continuous river of brilliant cut diamonds set in solid 18k yellow gold, polished to a mirror finish.",
    details: ["4.6ct VS clarity diamonds", "18k recycled yellow gold", "Hand set in Geneva", "Numbered, lifetime warranty"],
  },
  {
    id: "noir-quilted-tote",
    name: "Noir Quilted Tote",
    tagline: "Nappa leather with gold chain",
    category: "Bags",
    color: "Black",
    price: 1980,
    rating: 4.8,
    reviews: 312,
    image: p3,
    description: "Quilted lambskin, twisted gold chain, suede lined interior. The everyday object of desire.",
    details: ["Italian nappa lambskin", "24k gold plated hardware", "Suede interior", "Dust bag and certificate"],
  },
  {
    id: "horizon-tourbillon-watch",
    name: "Horizon Tourbillon",
    tagline: "Rose gold with alligator strap",
    category: "Watches",
    color: "Rose Gold",
    price: 14200,
    rating: 4.9,
    reviews: 42,
    image: p4,
    badge: "Limited 100",
    description: "Skeleton tourbillon movement housed in 18k rose gold, hand stitched alligator strap with gold deployant.",
    details: ["Swiss tourbillon, 72h reserve", "18k rose gold case 40mm", "Sapphire crystal, AR coated", "5 year movement warranty"],
  },
  {
    id: "amber-eau-de-parfum",
    name: "Ambre Eau de Parfum",
    tagline: "Amber, oud, vanilla bourbon",
    category: "Fragrance",
    color: "Amber",
    price: 320,
    rating: 4.7,
    reviews: 891,
    image: p5,
    description: "An amber rich oriental, slow burning with notes of Madagascan vanilla and Laotian oud.",
    details: ["100ml extrait de parfum", "Top notes bergamot and pink pepper", "Heart notes rose and oud", "Base notes amber, vanilla, musk"],
  },
  {
    id: "ivoire-cashmere-coat",
    name: "Ivoire Cashmere Coat",
    tagline: "Mongolian double face cashmere",
    category: "Outerwear",
    color: "Ivory",
    price: 3490,
    oldPrice: 3990,
    rating: 4.9,
    reviews: 76,
    image: p6,
    description: "A floor grazing coat tailored from double face cashmere, finished with horn buttons and hand rolled hems.",
    details: ["100 percent Mongolian cashmere", "Double face construction", "Horn buttons", "Made in Florence"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "nuit-satin-pump",
    name: "Nuit Satin Pump",
    tagline: "Silk satin with 105mm stiletto",
    category: "Shoes",
    color: "Black",
    price: 890,
    rating: 4.6,
    reviews: 245,
    image: p7,
    description: "Pointed toe silk satin pumps with a sculpted gold buckle and a kid leather sole.",
    details: ["Silk satin upper", "105mm stiletto", "24k gold plated buckle", "Made in Italy"],
    sizes: ["35", "36", "37", "38", "39", "40", "41"],
  },
  {
    id: "perle-drop-earrings",
    name: "Perle Drop Earrings",
    tagline: "South sea pearl with rose gold",
    category: "Jewelry",
    color: "Pearl",
    price: 1280,
    rating: 4.9,
    reviews: 154,
    image: p8,
    badge: "Bestseller",
    description: "South sea baroque pearls suspended from rose gold pave settings of brilliant cut diamonds.",
    details: ["South sea baroque pearls", "18k rose gold", "0.4ct pave diamonds", "Push back closure"],
  },
  {
    id: "celestine-pearl-necklace",
    name: "Celestine Pearl Necklace",
    tagline: "Akoya pearls with platinum clasp",
    category: "Jewelry",
    color: "Pearl",
    price: 4200,
    oldPrice: 4800,
    rating: 4.9,
    reviews: 88,
    image: p2,
    description: "A graduated strand of Japanese Akoya pearls finished with a platinum diamond clasp.",
    details: ["Akoya cultured pearls", "Platinum clasp", "0.2ct diamonds", "Hand knotted on silk"],
  },
  {
    id: "vesper-leather-clutch",
    name: "Vesper Leather Clutch",
    tagline: "Calf leather with gold trim",
    category: "Bags",
    color: "Ivory",
    price: 1420,
    rating: 4.7,
    reviews: 198,
    image: p3,
    badge: "New",
    description: "An evening clutch in vegetable tanned calfskin with hand polished gold trim and silk lining.",
    details: ["Vegetable tanned calf", "Gold plated frame", "Silk lining", "Made in Florence"],
  },
  {
    id: "lumiere-evening-sandal",
    name: "Lumière Evening Sandal",
    tagline: "Crystal and silk satin",
    category: "Shoes",
    color: "Crystal",
    price: 1180,
    oldPrice: 1390,
    rating: 4.8,
    reviews: 165,
    image: p7,
    description: "A sculpted evening sandal in silk satin, paved with hand set Austrian crystals.",
    details: ["Silk satin upper", "Hand set crystals", "95mm heel", "Made in Italy"],
    sizes: ["35", "36", "37", "38", "39", "40"],
  },
  {
    id: "soleil-eau-de-parfum",
    name: "Soleil Eau de Parfum",
    tagline: "Neroli, jasmine, white musk",
    category: "Fragrance",
    color: "Gold",
    price: 290,
    rating: 4.8,
    reviews: 612,
    image: p5,
    badge: "Bestseller",
    description: "A luminous floral composed in Grasse, opening on neroli and closing on white musk.",
    details: ["100ml extrait", "Top neroli, bergamot", "Heart jasmine, tuberose", "Base white musk, cedar"],
  },
  {
    id: "velours-silk-blouse",
    name: "Velours Silk Blouse",
    tagline: "Silk velvet with pearl buttons",
    category: "Women",
    color: "Ivory",
    price: 980,
    rating: 4.8,
    reviews: 94,
    image: p1,
    badge: "New",
    description: "A fluid silk velvet blouse with hand sewn pearl buttons, finished at the collar with raw edges.",
    details: ["Silk velvet", "Pearl shell buttons", "Hand finished collar", "Made in Milan"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "elara-diamond-ring",
    name: "Elara Solitaire Ring",
    tagline: "3ct oval diamond, platinum band",
    category: "Jewelry",
    color: "Platinum",
    price: 18500,
    rating: 5.0,
    reviews: 31,
    image: p2,
    badge: "Heirloom",
    description: "A three carat oval brilliant set in hand forged platinum with pave shoulders.",
    details: ["3ct F VVS1 oval", "Platinum 950", "Pave diamond shoulders", "GIA certified"],
  },
  {
    id: "noir-mini-bag",
    name: "Noir Mini Bag",
    tagline: "Quilted calf with chain",
    category: "Bags",
    color: "Black",
    price: 1240,
    rating: 4.7,
    reviews: 228,
    image: p3,
    description: "A compact quilted calf bag with convertible chain, worn as a shoulder bag or crossbody.",
    details: ["Quilted calf leather", "Convertible chain", "Gold hardware", "Made in Florence"],
  },
  {
    id: "regency-gold-watch",
    name: "Regency Moonphase",
    tagline: "Yellow gold moonphase dial",
    category: "Watches",
    color: "Gold",
    price: 8900,
    rating: 4.8,
    reviews: 57,
    image: p4,
    description: "A triple calendar moonphase with champagne guilloché dial in 18k yellow gold.",
    details: ["Triple calendar moonphase", "18k yellow gold 38mm", "Hand painted moonphase disc", "In-house movement"],
  },
];

export const categories = [
  "All",
  "Women",
  "Jewelry",
  "Bags",
  "Watches",
  "Fragrance",
  "Outerwear",
  "Shoes",
  "New Arrivals",
] as const;

export const colors = ["Emerald", "Gold", "Black", "Rose Gold", "Amber", "Ivory", "Pearl", "Platinum"] as const;

export const getProduct = (id: string) => products.find((p) => p.id === id);

export type CategoryMeta = {
  slug: string;
  name: Product["category"];
  tagline: string;
  description: string;
  image: string;
};

export const categoryList: CategoryMeta[] = [
  {
    slug: "women",
    name: "Women",
    tagline: "Couture and ready to wear",
    description: "Hand draped silks, sculpted gowns and everyday couture composed in our Milanese atelier.",
    image: catWomen,
  },
  {
    slug: "jewelry",
    name: "Jewelry",
    tagline: "High jewelry from Geneva",
    description: "Brilliant cut diamonds, recycled gold and rare gemstones set entirely by hand.",
    image: catJewelry,
  },
  {
    slug: "bags",
    name: "Bags",
    tagline: "Maroquinerie of Florence",
    description: "Quilted lambskin, vegetable tanned calf and twisted gold chains. The everyday object of desire.",
    image: catBags,
  },
  {
    slug: "watches",
    name: "Watches",
    tagline: "Swiss horology",
    description: "Tourbillon movements housed in noble metals, finished to mirror brilliance.",
    image: catWatches,
  },
  {
    slug: "fragrance",
    name: "Fragrance",
    tagline: "Composed in Grasse",
    description: "Slow burning extraits drawn from the rarest naturals of Madagascar, Laos and Provence.",
    image: catFragrance,
  },
  {
    slug: "shoes",
    name: "Shoes",
    tagline: "Hand lasted in Italy",
    description: "Silk satin pumps, kid leather flats and crystal evening sandals built last by last.",
    image: catShoes,
  },
  {
    slug: "outerwear",
    name: "Outerwear",
    tagline: "Mongolian cashmere",
    description: "Double face cashmere coats and tailored capes, made entirely in Florence.",
    image: catOuterwear,
  },
  {
    slug: "new-arrivals",
    name: "New Arrivals",
    tagline: "Fresh from the ateliers",
    description: "The newest compositions from our ateliers in Milan, Geneva and Paris, just arrived.",
    image: catWomen,
  },
];

export const getCategory = (slug: string) => categoryList.find((c) => c.slug === slug);
