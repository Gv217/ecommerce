import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Zap, Monitor, Settings, Smartphone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/client/dashboard");
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Hero Panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-10 relative overflow-hidden">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2">
          <div className="w-10 h-10 rounded-full gradient-cyan flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">
            Electra<span className="text-primary">Store</span>
          </span>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 space-y-6">
          <h1 className="text-4xl xl:text-5xl font-bold leading-tight">
            Shop the Latest{" "}
            <span className="text-gradient-cyan block">Electronics in 3D</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-md">
            Experience products in immersive 3D before you buy. Explore electronics like never before.
          </p>

          <div className="space-y-4 pt-4">
            <FeatureItem icon={<Monitor className="w-5 h-5" />} text="Interactive 3D product viewer" />
            <FeatureItem icon={<Settings className="w-5 h-5" />} text="Detailed specs & comparisons" />
            <FeatureItem icon={<Smartphone className="w-5 h-5" />} text="Latest gadgets & electronics" />
          </div>
        </div>

        {/* Footer */}
        <p className="relative z-10 text-sm text-muted-foreground">
          © 2025 ElectraStore — Premium Electronics
        </p>
      </div>

      {/* Right Login Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-card/50">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 justify-center mb-4">
            <div className="w-10 h-10 rounded-full gradient-cyan flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Electra<span className="text-primary">Store</span>
            </span>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Customer Login</h2>
            <p className="text-muted-foreground mt-1">Sign in to browse and shop electronics</p>
          </div>

          {/* Quick Demo Login */}
          <Button variant="outline-glow" className="w-full h-12 gap-2" type="button">
            <Zap className="w-4 h-4" />
            Quick Demo Login
          </Button>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-border" />
            <span className="text-sm text-muted-foreground">or sign in with email</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12 bg-input border-border"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 h-12 bg-input border-border"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" variant="gradient" className="w-full h-12 text-base gap-2">
              Sign In <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/client/register" className="text-primary hover:underline font-medium">
              Create one
            </Link>
          </p>

          <div className="flex justify-center gap-6 text-sm text-muted-foreground">
            <Link to="/seller/login" className="hover:text-foreground transition-colors">
              Seller Login →
            </Link>
            <Link to="/admin/login" className="hover:text-foreground transition-colors">
              Admin Login →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureItem = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
      {icon}
    </div>
    <span className="text-muted-foreground">{text}</span>
  </div>
);

export default LoginPage;
