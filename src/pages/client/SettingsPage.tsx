import { Bell, Globe, Lock, Moon, Sun, Shield, Smartphone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTheme } from "@/contexts/ThemeContext";
import { useState } from "react";

const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme();
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promoEmails, setPromoEmails] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);
  const [language, setLanguage] = useState("en");
  const [currency, setCurrency] = useState("usd");

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your preferences and account settings</p>
      </div>

      {/* Appearance */}
      <Card className="glass-card">
        <CardContent className="p-6 space-y-5">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            {theme === "dark" ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-primary" />}
            Appearance
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Dark Mode</p>
              <p className="text-xs text-muted-foreground">Toggle between dark and light theme</p>
            </div>
            <div className="flex items-center gap-3">
              <Sun className="w-4 h-4 text-muted-foreground" />
              <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
              <Moon className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="glass-card">
        <CardContent className="p-6 space-y-5">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" /> Notifications
          </h2>
          {[
            { label: "Email Notifications", desc: "Receive order confirmations and updates via email", checked: emailNotif, onChange: setEmailNotif },
            { label: "Push Notifications", desc: "Get real-time alerts on your device", checked: pushNotif, onChange: setPushNotif },
            { label: "Order Updates", desc: "Notifications when your order status changes", checked: orderUpdates, onChange: setOrderUpdates },
            { label: "Promotional Emails", desc: "Receive deals, discounts and new product announcements", checked: promoEmails, onChange: setPromoEmails },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Switch checked={item.checked} onCheckedChange={item.onChange} />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Security */}
      <Card className="glass-card">
        <CardContent className="p-6 space-y-5">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" /> Security
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Two-Factor Authentication</p>
              <p className="text-xs text-muted-foreground">Add an extra layer of security to your account</p>
            </div>
            <Switch checked={twoFactor} onCheckedChange={setTwoFactor} />
          </div>
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Change Password</p>
            <Input type="password" placeholder="Current password" className="bg-secondary/30 border-border/50" />
            <Input type="password" placeholder="New password" className="bg-secondary/30 border-border/50" />
            <Input type="password" placeholder="Confirm new password" className="bg-secondary/30 border-border/50" />
            <Button variant="outline-glow" size="sm">Update Password</Button>
          </div>
        </CardContent>
      </Card>

      {/* Language & Region */}
      <Card className="glass-card">
        <CardContent className="p-6 space-y-5">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" /> Language & Region
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-foreground mb-2">Language</p>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="bg-secondary/30 border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="de">Deutsch</SelectItem>
                  <SelectItem value="ja">日本語</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground mb-2">Currency</p>
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger className="bg-secondary/30 border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usd">USD ($)</SelectItem>
                  <SelectItem value="eur">EUR (€)</SelectItem>
                  <SelectItem value="gbp">GBP (£)</SelectItem>
                  <SelectItem value="jpy">JPY (¥)</SelectItem>
                  <SelectItem value="inr">INR (₹)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Connected Devices */}
      <Card className="glass-card">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-primary" /> Connected Devices
          </h2>
          {[
            { name: "MacBook Pro", type: "Desktop", lastActive: "Active now", active: true },
            { name: "iPhone 15 Pro", type: "Mobile", lastActive: "2 hours ago", active: false },
            { name: "iPad Air", type: "Tablet", lastActive: "3 days ago", active: false },
          ].map((device) => (
            <div key={device.name} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: device.active ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))" }} />
                <div>
                  <p className="text-sm font-medium text-foreground">{device.name}</p>
                  <p className="text-xs text-muted-foreground">{device.type} · {device.lastActive}</p>
                </div>
              </div>
              {!device.active && (
                <Button variant="ghost" size="sm" className="text-xs text-destructive hover:text-destructive">
                  Revoke
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="glass-card border-destructive/30">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-lg font-bold text-destructive flex items-center gap-2">
            <Lock className="w-5 h-5" /> Danger Zone
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Delete Account</p>
              <p className="text-xs text-muted-foreground">Permanently delete your account and all data</p>
            </div>
            <Button variant="destructive" size="sm">Delete Account</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;
