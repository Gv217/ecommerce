import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft, Star, Heart, Share2, ShoppingCart, Minus, Plus,
  Monitor, Play, RotateCw, Truck, Shield, RotateCcw, Cpu,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getProductById } from "@/data/products";
import { useCart } from "@/contexts/CartContext";

type ViewTab = "images" | "3d" | "video";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || "");
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [activeTab, setActiveTab] = useState<ViewTab>("images");
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedRam, setSelectedRam] = useState(0);
  const [selectedStorage, setSelectedStorage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <p className="text-muted-foreground text-lg">Product not found</p>
        <Link to="/client/dashboard">
          <Button variant="outline-glow">Back to Dashboard</Button>
        </Link>
      </div>
    );
  }

  const tabs: { key: ViewTab; label: string; icon: React.ReactNode }[] = [
    { key: "images", label: "Images", icon: <Monitor className="w-4 h-4" /> },
    { key: "3d", label: "3D View", icon: <RotateCw className="w-4 h-4" /> },
    { key: "video", label: "Video", icon: <Play className="w-4 h-4" /> },
  ];

  const handleMouseDown = (e: React.MouseEvent) => {
    if (activeTab !== "3d") return;
    setIsDragging(true);
    setDragStart(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - dragStart;
    setRotation((prev) => prev + delta * 0.5);
    setDragStart(e.clientX);
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/client/products" className="hover:text-primary flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Products
        </Link>
        <span>›</span>
        <span>{product.category}</span>
        <span>›</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Media */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeTab === tab.key
                    ? "gradient-cyan text-primary-foreground"
                    : "bg-secondary/50 text-muted-foreground border border-border hover:text-foreground"
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          <Card className="glass-card overflow-hidden">
            <div
              className="relative aspect-[4/3] flex items-center justify-center bg-secondary/20 overflow-hidden select-none"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              {activeTab === "images" && (
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              )}
              {activeTab === "3d" && (
                <div className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-w-[80%] max-h-[80%] object-contain transition-transform"
                    style={{ transform: `perspective(800px) rotateY(${rotation}deg)` }}
                    draggable={false}
                  />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-xs text-muted-foreground bg-background/60 px-3 py-1.5 rounded-full backdrop-blur-sm">
                    <RotateCw className="w-3 h-3" /> Drag to rotate
                  </div>
                </div>
              )}
              {activeTab === "video" && (
                <div className="flex flex-col items-center gap-4 text-muted-foreground">
                  <div className="w-20 h-20 rounded-full border-2 border-primary flex items-center justify-center">
                    <Play className="w-8 h-8 text-primary ml-1" />
                  </div>
                  <p className="text-sm">Product Video</p>
                </div>
              )}
            </div>
          </Card>

          <div className="flex gap-3 mt-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`w-16 h-16 rounded-lg border-2 overflow-hidden bg-secondary/30 cursor-pointer transition-colors ${
                  i === 0 ? "border-primary" : "border-border hover:border-primary/50"
                }`}
              >
                <img src={product.image} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Details */}
        <div className="space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className="text-primary border-primary/30 text-xs">{product.category}</Badge>
              <span className="text-sm text-muted-foreground">by {product.brand}</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">{product.name}</h1>
            <p className="text-sm text-muted-foreground">Model: {product.model}</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted"}`} />
              ))}
            </div>
            <span className="font-semibold text-foreground">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-foreground">{product.price}</span>
            <span className="text-lg text-muted-foreground line-through">{product.oldPrice}</span>
            <Badge className="bg-red-500/20 text-red-400 border-red-500/30 text-xs font-bold">{product.discount}</Badge>
          </div>

          <p className="text-muted-foreground text-sm leading-relaxed">{product.description}</p>

          {/* Color Selector */}
          {product.colors.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-foreground mb-2">
                Color: <span className="text-primary">{product.colors[selectedColor]}</span>
              </p>
              <div className="flex gap-2">
                {product.colors.map((color, i) => (
                  <button key={color} onClick={() => setSelectedColor(i)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      i === selectedColor ? "border-2 border-primary bg-primary/10 text-foreground" : "border border-border bg-secondary/30 text-muted-foreground hover:text-foreground"
                    }`}>{color}</button>
                ))}
              </div>
            </div>
          )}

          {product.ramOptions.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-foreground mb-2">RAM: <span className="text-primary">{product.ramOptions[selectedRam]}</span></p>
              <div className="flex gap-2">
                {product.ramOptions.map((ram, i) => (
                  <button key={ram} onClick={() => setSelectedRam(i)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      i === selectedRam ? "border-2 border-primary bg-primary/10 text-foreground" : "border border-border bg-secondary/30 text-muted-foreground hover:text-foreground"
                    }`}>{ram}</button>
                ))}
              </div>
            </div>
          )}

          {product.storageOptions.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-foreground mb-2">Storage: <span className="text-primary">{product.storageOptions[selectedStorage]}</span></p>
              <div className="flex gap-2">
                {product.storageOptions.map((storage, i) => (
                  <button key={storage} onClick={() => setSelectedStorage(i)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      i === selectedStorage ? "border-2 border-primary bg-primary/10 text-foreground" : "border border-border bg-secondary/30 text-muted-foreground hover:text-foreground"
                    }`}>{storage}</button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Cart */}
          <div className="flex items-center gap-4 pt-2">
            <div className="flex items-center border border-border rounded-lg">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 text-muted-foreground hover:text-foreground"><Minus className="w-4 h-4" /></button>
              <span className="w-10 text-center font-semibold text-foreground">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="p-3 text-muted-foreground hover:text-foreground"><Plus className="w-4 h-4" /></button>
            </div>
            <Button variant="gradient" className="flex-1 gap-2 h-12 text-base" onClick={() => addToCart(product, quantity)}>
              <ShoppingCart className="w-5 h-5" /> Add to Cart
            </Button>
            <Button variant="outline" size="icon" className="h-12 w-12 border-border" onClick={() => toggleWishlist(product)}>
              <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? "fill-red-500 text-red-500" : ""}`} />
            </Button>
            <Button variant="outline" size="icon" className="h-12 w-12 border-border">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Truck, label: "Free Shipping" },
              { icon: Shield, label: "24mo Warranty" },
              { icon: RotateCcw, label: "30-Day Return" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 px-3 py-3 rounded-lg border border-border bg-secondary/20 text-sm text-muted-foreground">
                <item.icon className="w-4 h-4 text-primary shrink-0" />{item.label}
              </div>
            ))}
          </div>

          {product.inStock && (
            <p className="text-sm text-green-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400" /> In Stock
            </p>
          )}
        </div>
      </div>

      {/* Specs */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2 mb-6">
            <Cpu className="w-5 h-5 text-primary" /> Technical Specifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            {product.specs.map((spec) => (
              <div key={spec.label} className="flex items-center justify-between py-3 border-b border-border/50">
                <span className="text-sm text-primary">{spec.label}</span>
                <span className="text-sm font-semibold text-foreground">{spec.value}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Reviews */}
      {product.customerReviews.length > 0 && (
        <Card className="glass-card">
          <CardContent className="p-6">
            <h2 className="text-lg font-bold text-foreground mb-6">Customer Reviews ({product.customerReviews.length})</h2>
            <div className="space-y-6">
              {product.customerReviews.map((review) => (
                <div key={review.author} className="space-y-2">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-secondary text-foreground text-xs">{review.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{review.author}</p>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3 h-3 ${i < Math.floor(review.rating) ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted"}`} />
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">{review.date}</span>
                      </div>
                    </div>
                  </div>
                  <p className="font-semibold text-foreground text-sm">{review.title}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{review.body}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ProductDetailPage;
