import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";

const statusFilters = ["All", "PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

const statusColor: Record<string, string> = {
  DELIVERED: "bg-green-500/20 text-green-400 border-green-500/30",
  SHIPPED: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  PROCESSING: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  PENDING: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  CANCELLED: "bg-red-500/20 text-red-400 border-red-500/30",
};

const orders = [
  {
    id: "ORD-2024-001",
    date: "2024-11-15",
    payment: "Visa ····4242",
    status: "DELIVERED",
    items: [{ product: products[0], qty: 1 }],
    total: "$2,499",
  },
  {
    id: "ORD-2024-002",
    date: "2024-12-01",
    payment: "PayPal",
    status: "SHIPPED",
    items: [
      { product: products[1], qty: 1 },
      { product: products[3], qty: 1 },
    ],
    total: "$1,248",
  },
  {
    id: "ORD-2024-003",
    date: "2025-01-10",
    payment: "Visa ····8901",
    status: "PROCESSING",
    items: [{ product: products[4], qty: 1 }],
    total: "$449",
  },
];

const OrdersPage = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = orders.filter(
    (o) => activeFilter === "All" || o.status === activeFilter
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Orders</h1>
        <p className="text-sm text-muted-foreground">{orders.length} total orders</p>
      </div>

      {/* Status Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        {statusFilters.map((s) => (
          <button
            key={s}
            onClick={() => setActiveFilter(s)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeFilter === s
                ? "gradient-cyan text-primary-foreground"
                : "bg-secondary/50 text-muted-foreground border border-border hover:text-foreground"
            }`}
          >
            {s === "All" ? "All" : s}
          </button>
        ))}
      </div>

      {/* Order Cards */}
      <div className="space-y-4">
        {filtered.map((order) => (
          <Card key={order.id} className="glass-card">
            <CardContent className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-bold text-foreground">{order.id}</p>
                  <p className="text-xs text-muted-foreground">{order.date} · {order.payment}</p>
                </div>
                <Badge variant="outline" className={`${statusColor[order.status]} text-xs font-bold`}>
                  {order.status}
                </Badge>
              </div>

              {/* Items */}
              <div className="space-y-3 mb-4">
                {order.items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-secondary/30 overflow-hidden shrink-0">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.qty} × {item.product.price}</p>
                    </div>
                    <span className="font-bold text-foreground">{item.product.price}</span>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-border/50 pt-4">
                <p className="text-sm text-foreground">
                  Total: <span className="font-bold">{order.total}</span>
                </p>
                <div className="flex gap-2">
                  {order.status === "DELIVERED" && (
                    <Button variant="outline-glow" size="sm" className="text-xs">
                      Write Review
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
