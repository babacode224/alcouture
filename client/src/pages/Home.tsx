import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products, testimonials } from "@/lib/data";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative h-[88vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/45 z-10" />
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-top"
        >
          <source src="/pictures/fashion_hero_video.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs sm:text-sm mb-4 block">
          Haute Couture &amp; Education
        </span>
        <h1 className="text-white text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
          Redefining{" "}
          <span className="italic font-light">Elegance</span>
        </h1>
        <p className="text-white/85 text-base sm:text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto leading-relaxed">
          Experience the pinnacle of bespoke tailoring or master the art of fashion at our world-renowned academy.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/shop">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 py-6 text-base hover:scale-105 transition-transform min-w-[160px]"
            >
              Shop Now
            </Button>
          </Link>
          <Link href="/academy">
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-foreground font-bold px-8 py-6 text-base min-w-[160px] transition-all"
            >
              Explore Academy
            </Button>
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-white/50">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-white/30 animate-pulse" />
      </div>
    </section>
  );
}

// ─── Featured Collections ─────────────────────────────────────────────────────
function FeaturedCollections() {
  const featured = products.slice(0, 4);
  const { addItem } = useCart();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Featured Collections
          </h2>
          <div className="h-1.5 w-16 bg-primary rounded-full" />
        </div>
        <Link
          href="/shop"
          className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all group text-sm"
        >
          View All Pieces{" "}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {featured.map((product) => (
          <div key={product.id} className="group cursor-pointer">
            <Link href={`/product/${product.id}`}>
              <div className="relative overflow-hidden rounded-xl mb-4 aspect-[3/4] bg-muted">
                {product.badge && (
                  <span className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded">
                    {product.badge}
                  </span>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      addItem(product, product.sizes[0], product.colors[0]);
                      toast.success(`${product.name} added to cart`);
                    }}
                    className="w-full bg-white text-foreground py-3 rounded-lg font-bold text-sm shadow-xl hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    Quick Add
                  </button>
                </div>
              </div>
            </Link>
            <Link href={`/product/${product.id}`}>
              <h3 className="font-bold text-base mb-1 hover:text-primary transition-colors">
                {product.name}
              </h3>
            </Link>
            <p className="text-muted-foreground text-sm mb-2">{product.collection}</p>
            <p className="text-primary font-extrabold">${product.price.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Academy Intro ────────────────────────────────────────────────────────────
function AcademyIntro() {
  return (
    <section className="bg-card py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div className="relative order-2 lg:order-1">
          <div className="absolute -top-6 -left-6 w-28 h-28 bg-primary/10 rounded-xl -z-10 hidden lg:block" />
          <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-primary/10 rounded-xl -z-10 hidden lg:block" />
          <img
            src="/pictures/7.jpeg"
            alt="Fashion student working on patterns"
            loading="lazy"
            decoding="async"
            className="w-full h-full md:h-[480px] object-cover rounded-2xl shadow-2xl"
          />
        </div>

        {/* Content */}
        <div className="space-y-7 order-1 lg:order-2">
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-2 block">
              The Academy
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Master the Art of Modern Couture
            </h2>
          </div>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our fashion academy is a breeding ground for the next generation of visionary designers. Under the mentorship of industry veterans, students learn the technical precision of pattern making, the creative flair of illustration, and the business acumen required to build a global brand.
          </p>
          <ul className="space-y-3">
            {[
              "Professional Garment Construction",
              "Bespoke Pattern Drafting",
              "Fashion Business & Branding",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <Link href="/academy">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-10 py-6"
              >
                Learn More About Courses
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const clientTestimonials = testimonials.filter((t) => t.type === "client");
  const allTestimonials = testimonials;

  return (
    <section className="py-24 px-4 sm:px-6 bg-background overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <Quote className="w-12 h-12 text-primary/30 mx-auto mb-8" />

        <div className="relative min-h-[200px]">
          {allTestimonials.map((t, i) => (
            <div
              key={t.id}
              className={`transition-all duration-500 ${
                i === current ? "opacity-100 translate-y-0" : "opacity-0 absolute inset-0 translate-y-4"
              }`}
            >
              <blockquote className="text-xl sm:text-2xl md:text-3xl font-light italic leading-relaxed text-foreground/90 mb-8">
                "{t.quote}"
              </blockquote>
              <div className="flex items-center justify-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary/30"
                />
                <div className="text-left">
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={() => setCurrent((c) => (c - 1 + allTestimonials.length) % allTestimonials.length)}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-2">
            {allTestimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === current ? "bg-primary w-6" : "bg-border"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={() => setCurrent((c) => (c + 1) % allTestimonials.length)}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Newsletter Section ───────────────────────────────────────────────────────
function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      toast.success("Welcome to the AL COUTURE family!");
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 bg-[#221d10]">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          Stay Ahead of the Trends
        </h2>
        <p className="text-white/60 mb-8 leading-relaxed">
          Join our exclusive newsletter to receive early access to new collections and academy updates.
        </p>
        {submitted ? (
          <div className="flex items-center justify-center gap-2 text-primary font-semibold text-lg">
            <CheckCircle2 className="w-6 h-6" />
            Thank you for subscribing!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 px-5 py-3.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
            />
            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 py-3.5 shrink-0"
            >
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}

// ─── Stats Banner ─────────────────────────────────────────────────────────────
function StatsBanner() {
  const stats = [
    { value: "30+", label: "Years of Excellence" },
    { value: "2,400+", label: "Bespoke Creations" },
    { value: "850+", label: "Academy Graduates" },
    { value: "12", label: "International Awards" },
  ];

  return (
    <section className="py-14 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-extrabold text-primary-foreground mb-1">{stat.value}</p>
              <p className="text-sm font-medium text-primary-foreground/70 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedCollections />
      <StatsBanner />
      <AcademyIntro />
      <TestimonialsSection />
      <NewsletterSection />
    </div>
  );
}
