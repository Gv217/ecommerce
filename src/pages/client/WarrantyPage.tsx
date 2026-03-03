import { Shield, CheckCircle, AlertTriangle, Clock, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";

const warranties = [
  {
    product: products[0],
    purchaseDate: "2024-11-15",
    expiryDate: "2026-11-15",
    status: "active",
    plan: "Extended - 24 months",
    claimCount: 0,
  },
  {
    product: products[1],
    purchaseDate: "2024-12-01",
    expiryDate: "2025-12-01",
    status: "active",
    plan: "Standard - 12 months",
    claimCount: 1,
  },
  {
    product: products[4],
    purchaseDate: "2023-06-10",
    expiryDate: "2024-06-10",
    status: "expired",
    plan: "Standard - 12 months",
    claimCount: 0,
  },
];

const statusConfig: Record<string, { color: string; icon: typeof CheckCircle; label: string }> = {
  active: { color: "bg-green-500/20 text-green-400 border-green-500/30", icon: CheckCircle, label: "Active" },
  expired: { color: "bg-red-500/20 text-red-400 border-red-500/30", icon: AlertTriangle, label: "Expired" },
  claimed: { color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30", icon: Clock, label: "Claim in Progress" },
};

const WarrantyPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Warranty Center</h1>
        <p className="text-sm text-muted-foreground">Manage your product warranties and claims</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="glass-card">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{warranties.filter((w) => w.status === "active").length}</p>
              <p className="text-xs text-muted-foreground">Active Warranties</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{warranties.filter((w) => w.status === "expired").length}</p>
              <p className="text-xs text-muted-foreground">Expired</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{warranties.reduce((sum, w) => sum + w.claimCount, 0)}</p>
              <p className="text-xs text-muted-foreground">Total Claims</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Warranty Cards */}
      <div className="space-y-4">
        {warranties.map((warranty) => {
          const config = statusConfig[warranty.status];
          const StatusIcon = config.icon;
          return (
            <Card key={warranty.product.id} className="glass-card">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="w-16 h-16 rounded-lg bg-secondary/30 overflow-hidden shrink-0">
                    <img src={warranty.product.image} alt={warranty.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h3 className="font-bold text-foreground">{warranty.product.name}</h3>
                      <Badge variant="outline" className={`${config.color} text-xs font-bold gap-1 w-fit`}>
                        <StatusIcon className="w-3 h-3" /> {config.label}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground">Purchase Date</p>
                        <p className="font-medium text-foreground">{warranty.purchaseDate}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Warranty Expiry</p>
                        <p className="font-medium text-foreground">{warranty.expiryDate}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Plan</p>
                        <p className="font-medium text-foreground">{warranty.plan}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Claims Made</p>
                        <p className="font-medium text-foreground">{warranty.claimCount}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      {warranty.status === "active" && (
                        <Button variant="outline-glow" size="sm" className="text-xs gap-1">
                          <Shield className="w-3 h-3" /> File a Claim
                        </Button>
                      )}
                      {warranty.status === "expired" && (
                        <Button variant="outline-glow" size="sm" className="text-xs gap-1">
                          Renew Warranty
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default WarrantyPage;
