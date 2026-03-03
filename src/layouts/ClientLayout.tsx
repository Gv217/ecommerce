import { Outlet, useNavigate } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ClientSidebar } from "@/components/ClientSidebar";
import { Input } from "@/components/ui/input";
import { Bell, Settings, ShoppingCart, Search, Zap, ChevronDown, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useTheme } from "@/contexts/ThemeContext";

const ClientLayout = () => {
  const { cartCount } = useCart();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <ClientSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Header Bar */}
          <header className="h-14 sm:h-16 flex items-center justify-between border-b border-border px-3 sm:px-6 bg-card/50 backdrop-blur-sm">
            <div className="flex items-center gap-2 sm:gap-4">
              <SidebarTrigger className="mr-1 sm:mr-2" />
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full gradient-cyan flex items-center justify-center shrink-0">
                  <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary-foreground" />
                </div>
                <span className="text-base sm:text-lg font-bold text-foreground hidden sm:inline">
                  Electra<span className="text-primary">Store</span>
                </span>
              </div>
            </div>

            <div className="flex-1 max-w-xl mx-2 sm:mx-6 hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search products, brands, categories..." className="pl-10 bg-secondary/50 border-border/50 h-10 text-sm" />
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground h-8 w-8 sm:h-10 sm:w-10" onClick={toggleTheme}>
                {theme === "dark" ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground h-8 w-8 sm:h-10 sm:w-10" onClick={() => navigate("/client/settings")}>
                <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground relative h-8 w-8 sm:h-10 sm:w-10">
                <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 w-2 h-2 bg-destructive rounded-full" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground relative h-8 w-8 sm:h-10 sm:w-10"
                onClick={() => navigate("/client/cart")}
              >
                <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </Button>
              <div className="flex items-center gap-2 ml-1 sm:ml-2 pl-1 sm:pl-2 border-l border-border cursor-pointer" onClick={() => navigate("/client/profile")}>
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs sm:text-sm font-bold">A</div>
                <div className="hidden lg:block">
                  <p className="text-sm font-medium text-foreground leading-none">Alice Johnson</p>
                  <p className="text-xs text-muted-foreground">CLIENT</p>
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground hidden lg:block" />
              </div>
            </div>
          </header>

          <div className="h-8 sm:h-10 flex items-center gap-3 sm:gap-6 px-3 sm:px-6 border-b border-border/50 text-[10px] sm:text-xs text-muted-foreground bg-background overflow-x-auto whitespace-nowrap">
            <span className="font-bold text-foreground">ElectraStore</span>
            <span className="hidden sm:inline">Enterprise Platform v2.0</span>
            <div className="flex-1" />
            <span className="hover:text-foreground cursor-pointer hidden md:inline">Privacy Policy</span>
            <span className="hover:text-foreground cursor-pointer hidden md:inline">Terms of Service</span>
            <span className="hover:text-foreground cursor-pointer hidden lg:inline">API Docs</span>
            <span className="hover:text-foreground cursor-pointer hidden md:inline">Support</span>
            <span className="hidden sm:inline">© 2025 ElectraStore</span>
          </div>

          <main className="flex-1 p-3 sm:p-6 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default ClientLayout;
