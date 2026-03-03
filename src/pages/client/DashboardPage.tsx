import {
  ShoppingCart,
  Package,
  Heart,
  Shield,
  TrendingUp,
  ArrowRight,
  Star,
  Search,
  Zap,
  Eye,
  RotateCw,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { products } from "@/data/products";
import { useCart } from "@/contexts/CartContext";

const stats = [
  { label: "TOTAL ORDERS", value: "3", change: "+15.2%", sub: "vs. last month" },
  { label: "WISHLIST ITEMS", value: "8", change: "+5%", sub: "vs. last month" },
  { label: "REVIEWS WRITTEN", value: "12", change: "+3%", sub: "vs. last month" },
  { label: "POINTS EARNED", value: "2,840", change: "+22.1%", sub: "vs. last month" },
];

const quickActions = [
  { label: "My Orders", icon: Package, color: "text-primary", url: "/client/orders" },
  { label: "Wishlist", icon: Heart, color: "text-red-400", url: "/client/wishlist" },
  { label: "Warranty", icon: Shield, color: "text-orange-400", url: "/client/warranty" },
  { label: "Settings", icon: TrendingUp, color: "text-green-400", url: "/client/settings" },
];

const categories = [
  { label: "All", emoji: "", active: true },
  { label: "Laptops", emoji: "💻" },
  { label: "Audio", emoji: "🎧" },
  { label: "Cameras", emoji: "📷" },
  { label: "Monitors", emoji: "🖥️" },
  { label: "Wearables", emoji: "⌚" },
  { label: "Smartphones", emoji: "📱" },
  { label: "Gaming", emoji: "🎮" },
  { label: "Tablets", emoji: "📟" },
];


const orders = [
  { id: "ORD-2024-001", items: "1 item(s)", total: "$2,499", status: "DELIVERED" },
  { id: "ORD-2024-002", items: "2 item(s)", total: "$1,248", status: "SHIPPED" },
  { id: "ORD-2024-003", items: "1 item(s)", total: "$449", status: "PROCESSING" },
];

const bundleItems = [
  { name: "ProBook Ultra ...", emoji: "💻" },
  { name: "Quantum X AN...", emoji: "🎧" },
  { name: "UltraView 4K ...", emoji: "🖥️" },
];

const statusColor: Record<string, string> = {
  DELIVERED: "bg-green-500/20 text-green-400 border-green-500/30",
  SHIPPED: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  PROCESSING: "bg-orange-500/20 text-orange-400 border-orange-500/30",
};

const DashboardPage = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <Card className="glass-card overflow-hidden">
        <CardContent className="p-8">
          <p className="text-primary text-sm font-medium mb-1">Welcome back 👋</p>
          <h1 className="text-3xl font-bold text-foreground mb-2">Hello, Customer!</h1>
          <p className="text-muted-foreground max-w-lg mb-6">
            Explore the latest electronics with immersive 3D views and detailed specs.
          </p>
          <Button variant="gradient" className="gap-2">
            Shop Electronics <ArrowRight className="w-4 h-4" />
          </Button>
        </CardContent>
      </Card>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="glass-card">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-2">
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  {stat.label}
                </p>
                <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px] px-1.5 h-5 gap-1 font-medium">
                  <TrendingUp className="w-3 h-3" />
                  {stat.change}
                </Badge>
              </div>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {quickActions.map((action) => (
          <Card
            key={action.label}
            onClick={() => navigate(action.url)}
            className="glass-card hover:bg-secondary/50 transition-colors cursor-pointer group"
          >
            <CardContent className="p-6 flex flex-col items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-secondary/50 border border-border flex items-center justify-center group-hover:border-primary/30 transition-colors">
                <action.icon className={`w-5 h-5 ${action.color}`} />
              </div>
              <span className="text-sm font-medium text-foreground">{action.label}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AI Smart Bundle */}
      <Card className="glass-card border-l-2 border-l-primary">
        <CardContent className="p-5">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full gradient-cyan flex items-center justify-center shrink-0 mt-1">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">AI Smart Bundle</h3>
                <p className="text-sm text-muted-foreground">
                  Complete workstation bundle: Laptop + Headphones + Monitor. Save $598!
                </p>
                <div className="flex items-center gap-3 mt-3 flex-wrap">
                  {bundleItems.map((item) => (
                    <span
                      key={item.name}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/80 border border-border text-xs text-foreground"
                    >
                      {item.emoji} {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm text-muted-foreground line-through">$3,747</p>
              <p className="text-xl font-bold text-primary">$3,149</p>
              <p className="text-xs text-green-400">Save $598</p>
              <Button variant="gradient" size="sm" className="mt-2 gap-1">
                <ShoppingCart className="w-3 h-3" /> Add Bundle
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Browse by Category */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-4">Browse by Category</h2>
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.label}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                cat.active
                  ? "gradient-cyan text-primary-foreground"
                  : "bg-secondary/50 text-muted-foreground border border-border hover:text-foreground hover:border-primary/30"
              }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Electronics */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="text-xl font-bold text-foreground">Featured Electronics</h2>
            <p className="text-sm text-muted-foreground">6 products found</p>
          </div>
          <Link to="/client/products">
            <Button variant="ghost" size="sm" className="gap-1 text-primary">
              View all <ArrowRight className="w-3 h-3" />
            </Button>
          </Link>
        </div>

        {/* Search */}
        <div className="max-w-md mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search electronics..."
              className="pl-10 bg-secondary/30 border-border/50"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <Card
              key={product.name}
              onClick={() => navigate(`/client/products/${product.id}`)}
              className="glass-card overflow-hidden group cursor-pointer hover:border-primary/30 transition-colors"
            >
              {/* Image area */}
              <div className="relative h-48 bg-secondary/30 overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                {/* Discount badge */}
                <Badge className="absolute top-3 left-3 bg-red-500/90 text-white border-0 text-xs font-bold">
                  {product.discount}
                </Badge>
                {product.has360 && (
                  <Badge className="absolute top-10 left-3 bg-primary/90 text-primary-foreground border-0 text-xs gap-1">
                    <RotateCw className="w-3 h-3" /> 360°
                  </Badge>
                )}
                {/* Hover actions */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-8 h-8 rounded-full bg-background/80 border border-border flex items-center justify-center text-foreground hover:text-primary">
                    <Heart className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 rounded-full bg-background/80 border border-border flex items-center justify-center text-foreground hover:text-primary">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground mb-1">
                  {product.category} · {product.store}
                </p>
                <h3 className="text-sm font-semibold text-foreground mb-1 truncate">
                  {product.name}
                </h3>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-muted text-muted"
                      }`}
                    />
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">
                    ({product.reviews.toLocaleString()})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-foreground">{product.price}</span>
                    <span className="text-sm text-muted-foreground line-through">
                      {product.oldPrice}
                    </span>
                  </div>
                  <Button variant="outline-glow" size="sm" className="text-xs gap-1 h-8"
                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}>
                    <ShoppingCart className="w-3 h-3" /> Add
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-foreground">Recent Orders</h2>
          <Link to="/client/orders">
            <Button variant="ghost" size="sm" className="gap-1 text-primary">
              View all <ArrowRight className="w-3 h-3" />
            </Button>
          </Link>
        </div>
        <Card className="glass-card">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-xs uppercase tracking-wider">Order ID</TableHead>
                <TableHead className="text-xs uppercase tracking-wider">Items</TableHead>
                <TableHead className="text-xs uppercase tracking-wider">Total</TableHead>
                <TableHead className="text-xs uppercase tracking-wider">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id} className="border-border">
                  <TableCell className="text-primary font-medium">{order.id}</TableCell>
                  <TableCell className="text-muted-foreground">{order.items}</TableCell>
                  <TableCell className="font-bold text-foreground">{order.total}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`${statusColor[order.status]} text-xs font-bold`}
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
