import { useState } from "react";
import { Check, HelpCircle, Shield, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bespokeStyles, fabricOptions, embellishments } from "@/lib/data";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type Measurements = {
  bust: string;
  waist: string;
  hips: string;
  shoulder: string;
  sleevLength: string;
};

export default function Bespoke() {
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [measurements, setMeasurements] = useState<Measurements>({
    bust: "",
    waist: "",
    hips: "",
    shoulder: "",
    sleevLength: "",
  });
  const [selectedFabric, setSelectedFabric] = useState<string | null>(null);
  const [selectedEmbellishments, setSelectedEmbellishments] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const selectedStyleData = bespokeStyles.find((s) => s.id === selectedStyle);
  const selectedEmbData = embellishments.filter((e) => selectedEmbellishments.includes(e.id));
  const embellishmentCost = selectedEmbData.reduce((sum, e) => sum + e.price, 0);
  const basePrice = selectedStyleData?.basePrice ?? 0;
  const totalEstimate = basePrice + embellishmentCost;

  const toggleEmbellishment = (id: string) => {
    setSelectedEmbellishments((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    if (!selectedStyle) {
      toast.error("Please select a style");
      return;
    }
    if (!measurements.bust || !measurements.waist) {
      toast.error("Please fill in your measurements");
      return;
    }
    if (!selectedFabric) {
      toast.error("Please select a fabric");
      return;
    }
    setSubmitted(true);
    toast.success("Your bespoke order request has been submitted!");
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Check className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-3xl font-extrabold">Request Submitted!</h1>
          <p className="text-muted-foreground leading-relaxed">
            Thank you for your bespoke order request. Our atelier team will review your selections and contact you within 24–48 hours to schedule your initial consultation.
          </p>
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 text-left space-y-2">
            <p className="font-bold text-sm">Order Summary</p>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Style</span>
              <span className="font-semibold capitalize">{selectedStyle}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Fabric</span>
              <span className="font-semibold capitalize">{selectedFabric}</span>
            </div>
            <div className="flex justify-between text-sm font-bold pt-2 border-t border-border">
              <span>Estimated Total</span>
              <span className="text-primary">${totalEstimate.toLocaleString()}</span>
            </div>
          </div>
          <Button
            onClick={() => setSubmitted(false)}
            className="bg-primary text-primary-foreground font-bold"
          >
            Start New Order
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-card border-b border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
            Bespoke Custom Order
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Crafted for You. Designed for Eternity. Begin your journey of personalized luxury with our master tailors.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Form Column */}
          <div className="lg:col-span-2 space-y-12">

            {/* Step 1: Style Selection */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                    01
                  </span>
                  <h2 className="text-xl font-extrabold">Select Your Style</h2>
                </div>
                <button className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline">
                  <HelpCircle className="w-3.5 h-3.5" /> View Guide
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {bespokeStyles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={cn(
                      "relative rounded-xl overflow-hidden aspect-[3/4] group transition-all",
                      selectedStyle === style.id
                        ? "ring-3 ring-primary ring-offset-2"
                        : "hover:ring-2 hover:ring-primary/50"
                    )}
                  >
                    <img
                      src={style.image}
                      alt={style.label}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
                      <span className="text-white font-bold text-lg">{style.label}</span>
                      {selectedStyle === style.id && (
                        <span className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
                          <Check className="w-4 h-4 text-primary-foreground" />
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Step 2: Measurements */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                    02
                  </span>
                  <h2 className="text-xl font-extrabold">Measurement Details</h2>
                </div>
                <button className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline">
                  <HelpCircle className="w-3.5 h-3.5" /> How to Measure
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Measurement Form */}
                <div className="space-y-4">
                  {[
                    { key: "bust", label: "Bust (cm)", placeholder: "e.g. 90" },
                    { key: "waist", label: "Waist (cm)", placeholder: "e.g. 70" },
                    { key: "hips", label: "Hips (cm)", placeholder: "e.g. 95" },
                    { key: "shoulder", label: "Shoulder (cm)", placeholder: "e.g. 40" },
                    { key: "sleevLength", label: "Sleeve Length (cm)", placeholder: "e.g. 60" },
                  ].map(({ key, label, placeholder }) => (
                    <div key={key}>
                      <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-1.5">
                        {label}
                      </label>
                      <input
                        type="number"
                        value={measurements[key as keyof Measurements]}
                        onChange={(e) =>
                          setMeasurements((prev) => ({ ...prev, [key]: e.target.value }))
                        }
                        placeholder={placeholder}
                        className="w-full px-4 py-3 bg-muted rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 border border-transparent focus:border-primary/30"
                      />
                    </div>
                  ))}
                </div>

                {/* Measurement Diagram */}
                <div className="bg-primary/5 border border-primary/15 rounded-xl p-6 flex flex-col items-center justify-center text-center">
                  <div className="text-6xl mb-4">🧍</div>
                  <p className="text-sm text-muted-foreground">
                    Click on a field to see where to measure on the diagram.
                  </p>
                  <div className="mt-4 space-y-2 text-xs text-left w-full">
                    {[
                      { label: "Bust", desc: "Measure around the fullest part of your chest" },
                      { label: "Waist", desc: "Measure around your natural waistline" },
                      { label: "Hips", desc: "Measure around the fullest part of your hips" },
                    ].map(({ label, desc }) => (
                      <div key={label} className="flex gap-2">
                        <span className="text-primary font-bold shrink-0">{label}:</span>
                        <span className="text-muted-foreground">{desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Step 3: Fabric & Embellishments */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                  03
                </span>
                <h2 className="text-xl font-extrabold">Fabric &amp; Embellishments</h2>
              </div>

              {/* Fabric Selection */}
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
                  Select Fabric
                </p>
                <div className="flex flex-wrap gap-4">
                  {fabricOptions.map((fabric) => (
                    <button
                      key={fabric.id}
                      onClick={() => setSelectedFabric(fabric.id)}
                      className={cn(
                        "flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all w-20",
                        selectedFabric === fabric.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
                        <img
                          src={fabric.image}
                          alt={fabric.label}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-xs font-semibold">{fabric.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Embellishments */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
                  Add Handcrafted Details
                </p>
                <div className="flex flex-wrap gap-3">
                  {embellishments.map((emb) => (
                    <button
                      key={emb.id}
                      onClick={() => toggleEmbellishment(emb.id)}
                      className={cn(
                        "flex items-center gap-2 px-5 py-2.5 rounded-full border-2 text-sm font-semibold transition-all",
                        selectedEmbellishments.includes(emb.id)
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border hover:border-primary hover:text-primary"
                      )}
                    >
                      {emb.label}
                      {emb.price > 0 && (
                        <span className={cn(
                          "text-xs",
                          selectedEmbellishments.includes(emb.id) ? "text-primary-foreground/70" : "text-muted-foreground"
                        )}>
                          +${emb.price}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Order Summary Sidebar */}
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              <h3 className="font-extrabold text-lg mb-5">Order Summary</h3>

              <div className="space-y-4 mb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">
                    Base Style
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold capitalize">
                      {selectedStyle ? bespokeStyles.find((s) => s.id === selectedStyle)?.label : "Not selected"}
                    </span>
                    {selectedStyle && (
                      <span className="text-primary font-bold text-sm">
                        Est. ${basePrice.toLocaleString()}+
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">
                    Fabric
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold capitalize">
                      {selectedFabric ? fabricOptions.find((f) => f.id === selectedFabric)?.label : "Not selected"}
                    </span>
                    <span className="text-muted-foreground text-sm">Included</span>
                  </div>
                </div>

                {selectedEmbData.length > 0 && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">
                      Custom Details
                    </p>
                    {selectedEmbData.map((emb) => (
                      <div key={emb.id} className="flex justify-between items-center">
                        <span className="font-semibold">{emb.label}</span>
                        {emb.price > 0 && (
                          <span className="text-primary font-bold text-sm">+${emb.price}</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-border pt-4 mb-5">
                <div className="flex justify-between items-center">
                  <span className="font-bold">Estimated Total</span>
                  <span className="text-2xl font-extrabold text-primary">
                    {selectedStyle ? `$${totalEstimate.toLocaleString()}` : "—"}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Final pricing determined after initial atelier consultation
                </p>
              </div>

              <Button
                onClick={handleSubmit}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold py-6 text-base"
              >
                Request Consultation
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* AL Promise */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-primary" />
                <p className="font-bold text-sm uppercase tracking-wider">The AL Promise</p>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every bespoke piece is hand-tailored over 120 hours using traditional French couture techniques.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
