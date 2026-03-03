import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Grid3X3, List, ShoppingCart, Star, RotateCw, Heart, Filter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { products } from "@/data/products";
import { useCart } from "@/contexts/CartContext";

const categories = [
  { label: "All", icon: "🔷" },
  { label: "Laptops", icon: "💻" },
  { label: "Audio", icon: "🎧" },
  { label: "Cameras", icon: "📷" },
  { label: "Monitors", icon: "🖥️" },
  { label: "Wearables", icon: "⌚" },
  { label: "Smartphones", icon: "📱" },
  { label: "Gaming", icon: "🎮" },
  { label: "Tablets", icon: "📟" },
];

const ProductsPage = () => {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [sortBy, setSortBy] = useState("featured");

  const filtered = products
    .filter((p) => activeCategory === "All" || p.category === activeCategory)
    .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter((p) => {
      const price = Number(p.price.replace(/[^0-9.]/g, ""));
      return price >= priceRange[0] && price <= priceRange[1];
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return Number(a.price.replace(/[^0-9.]/g, "")) - Number(b.price.replace(/[^0-9.]/g, ""));
      if (sortBy === "price-high") return Number(b.price.replace(/[^0-9.]/g, "")) - Number(a.price.replace(/[^0-9.]/g, ""));
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Electronics Store</h1>
        <p className="text-sm text-muted-foreground">{filtered.length} products available</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Category Sidebar - hidden on mobile */}
        <div className="hidden lg:block w-56 shrink-0 space-y-6">
          <Card className="glass-card">
            <CardContent className="p-4">
              <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-2 mb-3">
                <Filter className="w-3 h-3" /> Categories
              </h3>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat.label}
                    onClick={() => setActiveCategory(cat.label)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${
                      activeCategory === cat.label
                        ? "text-primary font-medium"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span>{cat.icon}</span> {cat.label}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-4">
              <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-2 mb-3">
                <Filter className="w-3 h-3" /> Price Range
              </h3>
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                max={5000}
                min={0}
                step={50}
                className="mt-4"
              />
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1].toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mobile category scroll */}
        <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.label)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat.label
                  ? "gradient-cyan text-primary-foreground"
                  : "bg-secondary/50 text-muted-foreground border border-border"
              }`}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>
        {/* Main Content */}
        <div className="flex-1 space-y-4">
          {/* Search + Sort */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search electronics..."
                className="pl-10 bg-secondary/30 border-border/50"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-36 bg-secondary/30 border-border/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low</SelectItem>
                <SelectItem value="price-high">Price: High</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex border border-border rounded-lg">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "text-primary" : "text-muted-foreground"}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${viewMode === "list" ? "text-primary" : "text-muted-foreground"}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Product Grid */}
          <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4" : "space-y-4"}>
            {filtered.map((product) => (
              <Card
                key={product.id}
                onClick={() => navigate(`/client/products/${product.id}`)}
                className="glass-card overflow-hidden group cursor-pointer hover:border-primary/30 transition-colors"
              >
                <div className={viewMode === "list" ? "flex" : ""}>
                  <div className={`relative ${viewMode === "list" ? "w-48 h-36" : "h-52"} bg-secondary/30 overflow-hidden`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-3 left-3 bg-red-500/90 text-white border-0 text-xs font-bold">
                      {product.discount}
                    </Badge>
                    {product.has360 && (
                      <Badge className="absolute top-10 left-3 bg-primary/90 text-primary-foreground border-0 text-xs gap-1">
                        <RotateCw className="w-3 h-3" /> 360°
                      </Badge>
                    )}
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/80 border border-border flex items-center justify-center hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? "fill-red-500 text-red-500" : ""}`} />
                    </button>
                  </div>
                  <CardContent className="p-4 flex-1">
                    <p className="text-xs text-muted-foreground mb-1">{product.category} · {product.store}</p>
                    <h3 className="text-sm font-semibold text-foreground mb-1 truncate">{product.name}</h3>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted"}`} />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">({product.reviews.toLocaleString()})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-foreground">{product.price}</span>
                        <span className="text-sm text-muted-foreground line-through">{product.oldPrice}</span>
                      </div>
                      <Button
                        variant="outline-glow"
                        size="sm"
                        className="text-xs gap-1 h-8"
                        onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                      >
                        <ShoppingCart className="w-3 h-3" /> Add
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
