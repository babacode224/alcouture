import { useState, useMemo } from "react";
import { Link } from "wouter";
import { SlidersHorizontal, ChevronDown, Heart, X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { products, type Product } from "@/lib/data";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const categories = ["Bridal", "Evening Wear", "Casuals", "Collections"] as const;
const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const colors = [
  { name: "White", hex: "#f5f5f5" },
  { name: "Black", hex: "#1a1a1a" },
  { name: "Champagne", hex: "#d4af7a" },
  { name: "Crimson", hex: "#8b1a1a" },
  { name: "Navy", hex: "#1a2744" },
];

type SortOption = "newest" | "price-asc" | "price-desc" | "popular";

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [wished, setWished] = useState(false);

  return (
    <div className="group">
      <Link href={`/product/${product.id}`}>
        <div className="relative overflow-hidden rounded-xl mb-4 aspect-[3/4] bg-muted cursor-pointer">
          {product.badge && (
            <span className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded">
              {product.badge}
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              setWished(!wished);
            }}
            className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
            aria-label="Add to wishlist"
          >
            <Heart
              className={cn("w-4 h-4 transition-colors", wished ? "fill-red-500 text-red-500" : "text-foreground")}
            />
          </button>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
            <button
              onClick={(e) => {
                e.preventDefault();
                addItem(product, product.sizes[0], product.colors[0]);
                toast.success(`${product.name} added to cart`);
              }}
              className="w-full bg-white text-foreground py-2.5 rounded-lg font-bold text-sm shadow-xl hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Quick Add
            </button>
          </div>
        </div>
      </Link>
      <div>
        <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-bold text-sm mb-1 hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-primary font-extrabold">${product.price.toLocaleString()}.00</p>
      </div>
    </div>
  );
}

function FiltersPanel({
  selectedCategories,
  setSelectedCategories,
  priceRange,
  setPriceRange,
  selectedSizes,
  setSelectedSizes,
  selectedColors,
  setSelectedColors,
  onReset,
}: {
  selectedCategories: string[];
  setSelectedCategories: (v: string[]) => void;
  priceRange: [number, number];
  setPriceRange: (v: [number, number]) => void;
  selectedSizes: string[];
  setSelectedSizes: (v: string[]) => void;
  selectedColors: string[];
  setSelectedColors: (v: string[]) => void;
  onReset: () => void;
}) {
  const toggleCategory = (cat: string) => {
    setSelectedCategories(
      selectedCategories.includes(cat)
        ? selectedCategories.filter((c) => c !== cat)
        : [...selectedCategories, cat]
    );
  };
  const toggleSize = (size: string) => {
    setSelectedSizes(
      selectedSizes.includes(size)
        ? selectedSizes.filter((s) => s !== size)
        : [...selectedSizes, size]
    );
  };
  const toggleColor = (color: string) => {
    setSelectedColors(
      selectedColors.includes(color)
        ? selectedColors.filter((c) => c !== color)
        : [...selectedColors, color]
    );
  };

  return (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-base flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4" /> Filters
        </h3>
        <button
          onClick={onReset}
          className="text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          Reset All
        </button>
      </div>

      {/* Category */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
          Category
        </p>
        <div className="space-y-2.5">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 cursor-pointer group">
              <Checkbox
                checked={selectedCategories.includes(cat)}
                onCheckedChange={() => toggleCategory(cat)}
                className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <span className="text-sm group-hover:text-primary transition-colors">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
          Price Range
        </p>
        <Slider
          value={[priceRange[1]]}
          min={100}
          max={5000}
          step={100}
          onValueChange={([v]) => setPriceRange([100, v])}
          className="mb-3"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>$100</span>
          <span className="text-foreground font-semibold">
            ${priceRange[1].toLocaleString()}
            {priceRange[1] >= 5000 ? "+" : ""}
          </span>
        </div>
      </div>

      {/* Size */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
          Size
        </p>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={cn(
                "py-2 text-xs font-semibold rounded-lg border transition-all",
                selectedSizes.includes(size)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border hover:border-primary hover:text-primary"
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color Palette */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
          Color Palette
        </p>
        <div className="flex gap-2 flex-wrap">
          {colors.map((color) => (
            <button
              key={color.name}
              onClick={() => toggleColor(color.name)}
              title={color.name}
              className={cn(
                "w-8 h-8 rounded-full border-2 transition-all",
                selectedColors.includes(color.name)
                  ? "border-primary scale-110"
                  : "border-transparent hover:border-primary/50"
              )}
              style={{ backgroundColor: color.hex }}
              aria-label={color.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Shop() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([100, 5000]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [search, setSearch] = useState("");

  const resetFilters = () => {
    setSelectedCategories([]);
    setPriceRange([100, 5000]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSearch("");
  };

  const filtered = useMemo(() => {
    let result = [...products];

    if (search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (selectedSizes.length > 0) {
      result = result.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        result.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        break;
    }

    return result;
  }, [selectedCategories, priceRange, selectedSizes, selectedColors, sortBy, search]);

  const filtersProps = {
    selectedCategories,
    setSelectedCategories,
    priceRange,
    setPriceRange,
    selectedSizes,
    setSelectedSizes,
    selectedColors,
    setSelectedColors,
    onReset: resetFilters,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Shop Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>›</span>
            <span className="text-foreground font-medium">Marketplace</span>
            <span>›</span>
            <span className="text-foreground font-medium">All Garments</span>
          </div>

          {/* Category Nav */}
          <div className="flex items-center gap-2 sm:gap-6 overflow-x-auto pb-1 scrollbar-hide">
            {["All", ...categories].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  if (cat === "All") setSelectedCategories([]);
                  else setSelectedCategories([cat]);
                }}
                className={cn(
                  "text-sm font-semibold whitespace-nowrap pb-1 border-b-2 transition-colors",
                  (cat === "All" && selectedCategories.length === 0) ||
                    selectedCategories.includes(cat)
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-56 shrink-0">
            <FiltersPanel {...filtersProps} />
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight">All Collections</h1>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Showing 1–{filtered.length} of {filtered.length} exquisite garments
                </p>
              </div>
              <div className="flex items-center gap-3">
                {/* Mobile Filter */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden gap-2">
                      <SlidersHorizontal className="w-4 h-4" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-72 overflow-y-auto">
                    <div className="pt-6">
                      <FiltersPanel {...filtersProps} />
                    </div>
                  </SheetContent>
                </Sheet>

                {/* Search */}
                <div className="relative hidden sm:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search couture..."
                    className="pl-9 pr-4 py-2 bg-muted rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 w-48"
                  />
                </div>

                {/* Sort */}
                <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                  <SelectTrigger className="w-44 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest Arrivals</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Active Filters */}
            {(selectedCategories.length > 0 || selectedSizes.length > 0) && (
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedCategories.map((cat) => (
                  <span
                    key={cat}
                    className="flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    {cat}
                    <button onClick={() => setSelectedCategories(selectedCategories.filter((c) => c !== cat))}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                {selectedSizes.map((size) => (
                  <span
                    key={size}
                    className="flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    Size {size}
                    <button onClick={() => setSelectedSizes(selectedSizes.filter((s) => s !== size))}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Product Grid */}
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-2xl font-bold mb-2">No items found</p>
                <p className="text-muted-foreground mb-6">Try adjusting your filters</p>
                <Button onClick={resetFilters} className="bg-primary text-primary-foreground">
                  Reset Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
