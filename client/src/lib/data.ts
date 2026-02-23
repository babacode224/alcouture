// ─── Product Data ────────────────────────────────────────────────────────────
export type Product = {
  id: number;
  name: string;
  category: "Bridal" | "Evening Wear" | "Casuals" | "Collections";
  collection: string;
  price: number;
  image: string;
  images: string[];
  sizes: string[];
  colors: string[];
  description: string;
  badge?: "NEW IN" | "LIMITED" | "BESTSELLER";
  rating: number;
  reviews: number;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Emerald Silk Gown",
    category: "Evening Wear",
    collection: "Bespoke Collection",
    price: 2450,
    image: "/pictures/1.jpeg",
    images: [
      "/pictures/2.jpeg",
      "/pictures/3.jpeg",
      "/pictures/4.jpeg",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Emerald", "Midnight Blue", "Ruby"],
    description: "A stunning emerald silk gown crafted with the finest Italian silk. Features a dramatic train and hand-stitched beadwork along the neckline. Perfect for galas and formal occasions.",
    badge: "NEW IN",
    rating: 4.9,
    reviews: 24,
  },
  {
    id: 2,
    name: "Seraphina Lace Gown",
    category: "Bridal",
    collection: "Bridal Elegance",
    price: 2450,
    image: "/pictures/5.jpeg",
    images: [
      "/pictures/6.jpeg",
      "/pictures/7.jpeg",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Ivory", "Champagne", "White"],
    description: "An exquisite bridal gown featuring intricate French lace overlay and a cathedral-length train. Hand-embroidered floral motifs adorn the bodice.",
    badge: "BESTSELLER",
    rating: 5.0,
    reviews: 42,
  },
  {
    id: 3,
    name: "Midnight Noir Silk",
    category: "Evening Wear",
    collection: "Evening Elegance",
    price: 1890,
    image: "/pictures/8.jpeg",
    images: [
      "/pictures/9.jpeg",
      "/pictures/10.jpeg",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Midnight Black", "Deep Navy"],
    description: "A sleek midnight silk dress with an asymmetric hemline and subtle draped detailing. The perfect statement piece for evening events.",
    rating: 4.8,
    reviews: 18,
  },
  {
    id: 4,
    name: "Urban Linen Co-ord",
    category: "Casuals",
    collection: "Modern Casuals",
    price: 450,
    image: "/pictures/11.jpeg",
    images: [
      "/pictures/12.jpeg",
      "/pictures/13.jpeg",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Natural", "Sage", "Sand"],
    description: "A relaxed linen co-ordinate set featuring wide-leg trousers and a relaxed blazer. Crafted from 100% organic linen for effortless everyday luxury.",
    badge: "NEW IN",
    rating: 4.7,
    reviews: 31,
  },
  {
    id: 5,
    name: "Aurelia Draped Gown",
    category: "Evening Wear",
    collection: "Evening Elegance",
    price: 3200,
    image: "/pictures/14.jpeg",
    images: [
      "/pictures/15.jpeg",
    ],
    sizes: ["S", "M", "L"],
    colors: ["Blush Pink", "Dusty Rose"],
    description: "A flowing draped gown in the softest blush chiffon. Features a one-shoulder silhouette with cascading fabric that moves beautifully.",
    badge: "LIMITED",
    rating: 4.9,
    reviews: 12,
  },
  {
    id: 6,
    name: "Odette Architectural Gown",
    category: "Bridal",
    collection: "Bridal Elegance",
    price: 2100,
    image: "/pictures/16.jpeg",
    images: [
      "/pictures/17.jpeg",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Pure White", "Ivory"],
    description: "A modern architectural bridal gown with structured shoulders and a sleek, minimalist silhouette. Features a dramatic low back.",
    rating: 4.8,
    reviews: 9,
  },
  {
    id: 7,
    name: "Luxe Champagne Slip",
    category: "Casuals",
    collection: "Modern Casuals",
    price: 320,
    image: "/pictures/18.jpeg",
    images: [
      "/pictures/20.jpeg",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Champagne", "Gold", "Silver"],
    description: "A luxurious satin slip dress in warm champagne. Versatile enough for both day and evening wear with its adjustable straps.",
    rating: 4.6,
    reviews: 27,
  },
  {
    id: 8,
    name: "Modernist Two-Piece",
    category: "Casuals",
    collection: "Spring Edit",
    price: 1100,
    image: "/pictures/21.jpeg",
    images: [
      "/pictures/22.jpeg",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Cream", "Camel", "Taupe"],
    description: "A sophisticated two-piece set featuring a cropped blazer and wide-leg trousers. Crafted from premium wool-blend fabric.",
    badge: "NEW IN",
    rating: 4.7,
    reviews: 15,
  },
  {
    id: 9,
    name: "Gold Embroidered Veil",
    category: "Bridal",
    collection: "Heritage Line",
    price: 850,
    image: "/pictures/23.jpeg",
    images: [
      "/pictures/24.jpeg",
    ],
    sizes: ["One Size"],
    colors: ["Ivory Gold", "White Gold"],
    description: "An heirloom-quality cathedral veil with hand-embroidered gold thread detailing. A timeless addition to any bridal ensemble.",
    rating: 5.0,
    reviews: 8,
  },
  {
    id: 10,
    name: "Charcoal Wool Blazer",
    category: "Casuals",
    collection: "Executive Series",
    price: 1600,
    image: "/pictures/25.jpeg",
    images: [
      "/pictures/26.jpeg",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Charcoal", "Navy", "Black"],
    description: "A tailored charcoal wool blazer with a structured silhouette. Features hand-stitched lapels and custom-made buttons.",
    badge: "BESTSELLER",
    rating: 4.9,
    reviews: 36,
  },
  {
    id: 11,
    name: "Crimson Velvet Gown",
    category: "Evening Wear",
    collection: "Haute Couture 24",
    price: 3800,
    image: "/pictures/27.jpeg",
    images: [
      "/pictures/28.jpeg",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Crimson", "Burgundy", "Plum"],
    description: "A dramatic crimson velvet gown with a deep V-neckline and floor-sweeping skirt. Handcrafted with the finest Italian velvet.",
    badge: "LIMITED",
    rating: 4.9,
    reviews: 6,
  },
  {
    id: 12,
    name: "Pearl Embellished Jacket",
    category: "Collections",
    collection: "Spring/Summer 2024",
    price: 2200,
    image: "/pictures/29.jpeg",
    images: [
      "/pictures/30.jpeg",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ivory", "Blush", "Black"],
    description: "A statement jacket adorned with hand-placed freshwater pearls. A wearable work of art that elevates any outfit.",
    rating: 4.8,
    reviews: 11,
  },
];

// ─── Course Data ──────────────────────────────────────────────────────────────
export type Course = {
  id: number;
  title: string;
  duration: string;
  level: string;
  description: string;
  image: string;
  price: number;
  curriculum: string[];
};

export const courses: Course[] = [
  {
    id: 1,
    title: "Fashion Design Basics",
    duration: "4 Months",
    level: "Beginner",
    description: "Learn the fundamental pillars of fashion design: from conceptual sketching to basic pattern drafting and draping techniques.",
    image: "/pictures/1.jpeg",
    price: 2800,
    curriculum: ["Sketching & Illustration", "Fabric Knowledge", "Basic Pattern Drafting", "Hand Sewing Techniques", "Design Principles"],
  },
  {
    id: 2,
    title: "Advanced Tailoring",
    duration: "11 Months",
    level: "Intermediate",
    description: "Master the intricacies of bespoke tailoring. Construction of complex garments including suits, coats, and architectural pieces.",
    image: "/pictures/2.jpeg",
    price: 6500,
    curriculum: ["Bespoke Suit Construction", "Advanced Pattern Making", "Couture Techniques", "Fitting & Alterations", "Business of Tailoring"],
  },
  {
    id: 3,
    title: "Bridal Specialist",
    duration: "6 Months",
    level: "Advanced",
    description: "A specialized intensive course focusing on luxury bridal wear: fine drapery, embroidery, and delicate fabric manipulation techniques.",
    image: "/pictures/3.jpeg",
    price: 4200,
    curriculum: ["Bridal Silhouettes", "Lace & Embroidery", "Beadwork & Embellishments", "Veil Construction", "Client Consultation"],
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
export type Testimonial = {
  id: number;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  type: "client" | "student";
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Alexandra Vaught",
    role: "Bespoke Client & Alumna",
    quote: "AL Couture doesn't just make clothes; they create masterpieces. The level of detail in my wedding gown was beyond anything I could have imagined. And as a graduate of their Academy, I can say the education is truly world-class.",
    avatar: "/pictures/4.jpeg",
    type: "client",
  },
  {
    id: 2,
    name: "Elena Rossi",
    role: "Fashion Design Graduate",
    quote: "AL COUTURE didn't just teach me how to sew; they taught me how to think like a designer. The mentorship from actual industry icons was the catalyst for my brand's launch.",
    avatar: "/pictures/5.jpeg",
    type: "student",
  },
  {
    id: 3,
    name: "Marcus Thomas",
    role: "Advanced Tailoring Graduate",
    quote: "The technical precision I gained in the Advanced Tailoring program is world-class. I graduated with a portfolio that immediately opened doors at the highest levels of luxury menswear.",
    avatar: "/pictures/6.jpeg",
    type: "student",
  },
  {
    id: 4,
    name: "Sophia Chen",
    role: "Bridal Specialist Graduate",
    quote: "Specializing in bridal at AL COUTURE gave me the niche expertise required for the luxury wedding market. Their focus on intricate handwork is unparalleled in modern education.",
    avatar: "/pictures/7.jpeg",
    type: "student",
  },
];

// ─── Gallery Collections ──────────────────────────────────────────────────────
export type GalleryImage =
  | { src: string; alt: string; span: string }
  | { src: string; alt: string; label: string; sublabel: string; span: string };

export type GalleryCollection = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  images: GalleryImage[];
};

export const galleryCollections: GalleryCollection[] = [
  {
    id: 1,
    title: "Bridal Couture",
    subtitle: "Collection One",
    description: "Ethereal silhouettes designed for the most memorable moments. Hand-stitched elegance meets timeless romance.",
    images: [
      { src: "/pictures/1.jpeg", alt: "Couture 1", span: "large" },
      { src: "/pictures/2.jpeg", alt: "Couture 2", span: "small" },
      { src: "/pictures/3.jpeg", alt: "Couture 3", span: "small" },
      { src: "/pictures/4.jpeg", alt: "Couture 4", span: "small" },
      { src: "/pictures/5.jpeg", alt: "Couture 5", span: "small" },
      { src: "/pictures/6.jpeg", alt: "Couture 6", span: "small" },
      { src: "/pictures/7.jpeg", alt: "Couture 7", span: "small" },
      { src: "/pictures/8.jpeg", alt: "Couture 8", span: "small" },
      { src: "/pictures/9.jpeg", alt: "Couture 9", span: "small" },
      { src: "/pictures/10.jpeg", alt: "Couture 10", span: "small" },
    ],
  },
  {
    id: 2,
    title: "Evening Elegance",
    subtitle: "Collection Two",
    description: "Mastering the art of the gala. Bold silhouettes and intricate beadwork for the modern sophisticate.",
    images: [
      { src: "/pictures/11.jpeg", alt: "Evening 11", span: "small" },
      { src: "/pictures/12.jpeg", alt: "Evening 12", span: "small" },
      { src: "/pictures/13.jpeg", alt: "Evening 13", span: "small" },
      { src: "/pictures/14.jpeg", alt: "Evening 14", span: "small" },
      { src: "/pictures/15.jpeg", alt: "Evening 15", span: "small" },
      { src: "/pictures/16.jpeg", alt: "Evening 16", span: "small" },
      { src: "/pictures/17.jpeg", alt: "Evening 17", span: "small" },
      { src: "/pictures/18.jpeg", alt: "Evening 18", span: "small" },
      { src: "/pictures/20.jpeg", alt: "Evening 20", span: "small" },
      { src: "/pictures/21.jpeg", alt: "Evening 21", span: "small" },
      { src: "/pictures/22.jpeg", alt: "Evening 22", span: "small" },
      { src: "/pictures/23.jpeg", alt: "Evening 23", span: "small" },
    ],
  },
  {
    id: 3,
    title: "Modern Casuals",
    subtitle: "Collection Three",
    description: "Elevated essentials for the everyday wardrobe. Redefining comfort through luxury materials.",
    images: [
      { src: "/pictures/24.jpeg", alt: "Casuals 24", label: "Artisan Fit", sublabel: "Contemporary", span: "small" },
      { src: "/pictures/25.jpeg", alt: "Casuals 25", label: "Urban Drip", sublabel: "Signature", span: "small" },
      { src: "/pictures/26.jpeg", alt: "Casuals 26", label: "Street Chic", sublabel: "Everyday", span: "small" },
      { src: "/pictures/27.jpeg", alt: "Casuals 27", label: "Elegance", sublabel: "Hand Finished", span: "small" },
      { src: "/pictures/28.jpeg", alt: "Casuals 28", label: "Relaxed", sublabel: "Comfort", span: "small" },
      { src: "/pictures/29.jpeg", alt: "Casuals 29", label: "Tailored", sublabel: "Modern", span: "small" },
      { src: "/pictures/30.jpeg", alt: "Casuals 30", label: "Bespoke", sublabel: "Classic", span: "small" },
    ],
  },
];

// ─// ─── Bespoke Styles ──────────────────────────────────────────────────────
export type BespokeStyle = { id: string; label: string; image: string; basePrice: number };
export type FabricOption = { id: string; label: string; image: string };
export type Embellishment = { id: string; label: string; price: number };

export const bespokeStyles: BespokeStyle[] = [
  {
    id: "bridal",
    label: "Bridal",
    image: "/pictures/18.jpeg",
    basePrice: 4200,
  },
  {
    id: "gala",
    label: "Gala",
    image: "/pictures/20.jpeg",
    basePrice: 3200,
  },
  {
    id: "suits",
    label: "Custom Suits",
    image: "/pictures/21.jpeg",
    basePrice: 2800,
  },
];

export const fabricOptions: FabricOption[] = [
  { id: "silk", label: "Silk", image: "/pictures/22.jpeg" },
  { id: "lace", label: "Lace", image: "/pictures/23.jpeg" },
  { id: "velvet", label: "Velvet", image: "/pictures/24.jpeg" },
  { id: "crepe", label: "Crepe", image: "/pictures/25.jpeg" },
];

export const embellishments: Embellishment[] = [
  { id: "beadwork", label: "Beadwork", price: 850 },
  { id: "embroidery", label: "Embroidery", price: 650 },
  { id: "custom", label: "Custom Request", price: 0 },
];
