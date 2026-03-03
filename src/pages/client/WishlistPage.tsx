import { useNavigate } from "react-router-dom";
import { Heart, ShoppingCart, Star, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";

const WishlistPage = () => {
  const navigate = useNavigate();
  const { wishlistItems, toggleWishlist, addToCart } = useCart();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Wishlist</h1>
        <p className="text-sm text-muted-foreground">{wishlistItems.length} item(s) saved</p>
      </div>

      {wishlistItems.length === 0 ? (
        <Card className="glass-card">
          <CardContent className="p-12 text-center">
            <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">Your wishlist is empty</p>
            <p className="text-xs text-muted-foreground mt-1">Browse products and click the heart icon to save items</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {wishlistItems.map((product) => (
            <Card
              key={product.id}
              onClick={() => navigate(`/client/products/${product.id}`)}
              className="glass-card overflow-hidden group cursor-pointer hover:border-primary/30 transition-colors"
            >
              <div className="relative h-48 bg-secondary/30 overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <button
                  onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/80 border border-border flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4 text-destructive" />
                </button>
              </div>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground mb-1">{product.category} · {product.store}</p>
                <h3 className="text-sm font-semibold text-foreground mb-1 truncate">{product.name}</h3>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted"}`} />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-foreground">{product.price}</span>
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
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
