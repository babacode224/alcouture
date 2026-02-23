import { CheckCircle2, ChevronRight, Diamond, Star, Award, Target, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[60vh] sm:h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img
            src="/pictures/banner_2.webp"
            alt="About AL Couture"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-primary text-sm font-bold uppercase tracking-widest block mb-4">
            Our Story
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Redefining <span className="text-primary italic font-light">Elegance</span>
          </h1>
          <p className="text-white/80 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
            At the intersection of precision tailoring and contemporary African aesthetics, AL COUTURE stands as a visionary leader in Nigeria's fashion landscape.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/10 transform rotate-2 rounded-[2rem] -z-10" />
              <img
                src="/pictures/15.jpeg"
                alt="Tayo Aremu"
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-3xl object-cover shadow-2xl border-2 border-border"
              />
              <div className="absolute -bottom-6 -right-6 bg-background border border-border/50 p-6 rounded-2xl shadow-xl w-64 hidden sm:block">
                <Diamond className="w-8 h-8 text-primary mb-3" />
                <p className="font-bold text-lg leading-tight mb-1">Tayo Aremu</p>
                <p className="text-sm text-muted-foreground">Creative Director</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-widest uppercase">
                <Star className="w-4 h-4" />
                Visionary Leadership
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                Meet the Creative Director
              </h2>
              <div className="h-1.5 w-16 bg-primary rounded-full" />
              <p className="text-muted-foreground text-lg leading-relaxed">
                As the Creative Director of AL COUTURE & FASHION ACADEMY, Tayo has cultivated a brand synonymous with sophistication and structural excellence. Driven by a passion for refined silhouettes and high-caliber craftsmanship, the brand is dedicated to the woman who commands attention through elegance rather than excess.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Tayo stands as a visionary leader in Nigeria's fashion landscape, constantly fusing innovative design with impeccable fit to ensure that every garment is a testament to the wearer's unique personality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-card border border-border p-10 sm:p-14 rounded-[2rem] relative overflow-hidden group hover:border-primary/30 transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
              <Target className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl sm:text-3xl font-extrabold mb-4">Our Mission Statement</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                At AL COUTURE & FASHION ACADEMY, our mission is to redefine modern luxury for the contemporary African woman. We are committed to designing premium, trend-forward apparel that empowers our clients to feel confident, refined, and effortlessly beautiful. By fusing innovative design with impeccable fit, we ensure that every garment is a testament to the wearer’s unique personality and high standards of style.
              </p>
            </div>

            <div className="bg-[#1a1a19] text-white p-10 sm:p-14 rounded-[2rem] relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-br-full -z-10 transition-transform group-hover:scale-110" />
              <Eye className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl sm:text-3xl font-extrabold mb-4">Our Vision Statement</h3>
              <p className="text-white/70 leading-relaxed text-lg">
                Our vision is to evolve into a global powerhouse of contemporary African fashion—a brand recognized for its timeless designs, exceptional artistry, and uncompromising quality. We aim to inspire a new generation of women across the continent and beyond to express their individuality through sophisticated styles that transcend borders and seasons.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6">
              Exclusive Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Discover our diverse portfolio of sartorial excellence, from personalized couture to industry-leading fashion education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Bespoke Couture",
                desc: "An intimate, personalized design experience where we create one-of-a-kind garments tailored to your exact measurements and aesthetic preferences.",
              },
              {
                title: "Bridal Artistry",
                desc: "From ethereal wedding gowns to avant-garde reception looks, we craft breathtaking bridal wear that captures the magic of your most significant moments.",
              },
              {
                title: "High-Octane Occasion Wear",
                desc: "Sophisticated Owambe ensembles and statement skirt-and-blouse sets designed to make you the focal point of any high-profile event.",
              },
              {
                title: "Corporate & Contemporary",
                desc: "Sharply tailored office wear and 'English' silhouettes that transition seamlessly from the boardroom to an evening out.",
              },
              {
                title: "Junior Couture",
                desc: "Premium fashion for the next generation, offering high-quality native and western styles for children that prioritize both style and comfort.",
              },
              {
                title: "The Fashion Academy",
                desc: "A premier training ground for aspiring designers. We provide rigorous, hands-on education in pattern drafting, garment construction, and the business of fashion to shape the industry leaders of tomorrow.",
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-background border border-border p-8 rounded-2xl flex flex-col items-start gap-4 hover:shadow-lg transition-all hover:border-primary/50 group">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  0{idx + 1}
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/pictures/10.jpeg')] bg-cover bg-center mix-blend-overlay opacity-20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6">
            Begin Your Fashion Journey
          </h2>
          <p className="text-xl text-white/80 mb-10">
            Whether you seek custom bespoke garments or wish to start a career in fashion, we are ready to welcome you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <Button
               size="lg"
               variant="secondary"
               className="w-full sm:w-auto font-bold px-8 bg-white text-primary hover:bg-white/90"
             >
               Book Consultation
             </Button>
             <Button
               size="lg"
               className="w-full sm:w-auto font-bold px-8 bg-transparent text-white border-2 border-white hover:bg-white/10"
             >
               Join the Academy
             </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
