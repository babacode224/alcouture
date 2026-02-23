import { useState } from "react";
import { Facebook, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { galleryCollections } from "@/lib/data";
import { cn } from "@/lib/utils";

const facebookHighlights = [
  "/pictures/30.jpeg",
  "/pictures/1.jpeg",
  "/pictures/2.jpeg",
  "/pictures/3.jpeg",
  "/pictures/4.jpeg",
];

function LightboxModal({
  src,
  alt,
  onClose,
}: {
  src: string;
  alt: string;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
        onClick={onClose}
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </button>
      <img
        src={src.replace("w=400", "w=1200").replace("w=300", "w=1200")}
        alt={alt}
        className="max-w-full max-h-[90vh] object-contain rounded-xl"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}

export default function Gallery() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Bridal Couture", "Evening Elegance", "Modern Casuals"];

  const filteredCollections =
    activeFilter === "All"
      ? galleryCollections
      : galleryCollections.filter((c) => c.title === activeFilter);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative h-72 sm:h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/55 z-10" />
          <img
            src="/pictures/banner_1.webp"
            alt="Portfolio hero"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 text-center px-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-3">
            Artisanal <span className="text-primary italic font-light">Portfolio</span>
          </h1>
          <p className="text-white/70 text-sm sm:text-base uppercase tracking-widest font-medium">
            Curated Display of Couture Excellence and Bespoke Craftsmanship
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="border-b border-border bg-card sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-1">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "px-5 py-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors",
                  activeFilter === filter
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Collections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {filteredCollections.map((collection, idx) => (
          <section key={collection.id}>
            {/* Collection Header */}
            <div
              className={cn(
                "flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4",
                idx % 2 !== 0 && "sm:flex-row-reverse"
              )}
            >
              <div className={cn(idx % 2 !== 0 && "text-right")}>
                <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
                  {collection.subtitle}
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {collection.title.split(" ").map((word, i) => (
                    <span key={i}>
                      {i === 0 ? word : <em className="font-light not-italic"> {word}</em>}
                    </span>
                  ))}
                </h2>
              </div>
              <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
                {collection.description}
              </p>
            </div>

            {/* Gallery Grid */}
            {collection.id === 1 ? (
              // Bridal: Large + 2 small
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  className="sm:row-span-2 rounded-2xl overflow-hidden cursor-pointer group"
                  onClick={() =>
                    setLightbox({ src: collection.images[0].src, alt: collection.images[0].alt })
                  }
                >
                  <img
                    src={collection.images[0].src}
                    alt={collection.images[0].alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 min-h-[300px] sm:min-h-[500px]"
                  />
                </div>
                {collection.images.slice(1).map((img, i) => (
                  <div
                    key={i}
                    className="rounded-2xl overflow-hidden cursor-pointer group aspect-[4/3]"
                    onClick={() => setLightbox({ src: img.src, alt: img.alt })}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                ))}
              </div>
            ) : collection.id === 2 ? (
              // Evening: 4 equal grid
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {collection.images.map((img, i) => (
                  <div
                    key={i}
                    className="rounded-2xl overflow-hidden cursor-pointer group aspect-[3/4]"
                    onClick={() => setLightbox({ src: img.src, alt: img.alt })}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                ))}
              </div>
            ) : (
              // Casuals: 3 with labels
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {collection.images.map((img, i) => (
                  <div
                    key={i}
                    className="group cursor-pointer"
                    onClick={() => setLightbox({ src: img.src, alt: img.alt })}
                  >
                    <div className="rounded-2xl overflow-hidden aspect-square mb-3">
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    {'label' in img && img.label && (
                      <div>
                        <p className="font-bold text-sm">{img.label}</p>
                        <p className="text-xs text-muted-foreground">{'sublabel' in img ? img.sublabel : ''}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}

        {/* Facebook Gallery Highlights */}
        <section className="bg-muted/50 rounded-3xl p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">Facebook Gallery Highlights</h2>
          <p className="text-muted-foreground text-sm mb-6">
            Follow our journey and see the latest creations fresh from the atelier.
          </p>
          <Button
            variant="outline"
            className="gap-2 font-bold border-[#1877f2] text-[#1877f2] hover:bg-[#1877f2] hover:text-white mb-8"
          >
            <Facebook className="w-4 h-4" />
            Follow on Facebook
          </Button>

          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {facebookHighlights.map((src, i) => (
              <div
                key={i}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer group relative"
                onClick={() => setLightbox({ src, alt: `Facebook highlight ${i + 1}` })}
              >
                <img
                  src={src}
                  alt={`Social media highlight ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ExternalLink className="w-5 h-5 text-white" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <LightboxModal
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}
