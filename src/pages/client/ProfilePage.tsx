import { useState } from "react";
import { Camera, Edit3, MapPin, Mail, Phone, Calendar, Award, ShoppingBag, Heart, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Alice Johnson",
    email: "alice.johnson@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    joinDate: "March 2024",
    bio: "Tech enthusiast and early adopter. Love exploring the latest gadgets and electronics. Always on the lookout for the best deals on premium products.",
  });

  const stats = [
    { label: "Orders", value: "24", icon: ShoppingBag },
    { label: "Wishlist", value: "8", icon: Heart },
    { label: "Reviews", value: "12", icon: Star },
    { label: "Points", value: "2,840", icon: Award },
  ];

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
        <p className="text-sm text-muted-foreground">View and manage your personal information</p>
      </div>

      {/* Profile Header */}
      <Card className="glass-card overflow-hidden">
        <div className="h-32 gradient-cyan relative">
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <CardContent className="p-6 -mt-16 relative">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
            <div className="relative">
              <Avatar className="w-24 h-24 border-4 border-background">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">AJ</AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-foreground">{profile.name}</h2>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {profile.location}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">Premium Member</Badge>
                <Badge variant="outline" className="text-xs">Since {profile.joinDate}</Badge>
              </div>
            </div>
            <Button
              variant={isEditing ? "gradient" : "outline-glow"}
              size="sm"
              className="gap-1"
              onClick={() => setIsEditing(!isEditing)}
            >
              <Edit3 className="w-3 h-3" /> {isEditing ? "Save Changes" : "Edit Profile"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="glass-card">
            <CardContent className="p-4 text-center">
              <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bio */}
      <Card className="glass-card">
        <CardContent className="p-6 space-y-4">
          <h3 className="font-bold text-foreground">About</h3>
          {isEditing ? (
            <textarea
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="w-full h-24 bg-secondary/30 border border-border/50 rounded-lg p-3 text-sm text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary"
            />
          ) : (
            <p className="text-sm text-muted-foreground leading-relaxed">{profile.bio}</p>
          )}
        </CardContent>
      </Card>

      {/* Personal Info */}
      <Card className="glass-card">
        <CardContent className="p-6 space-y-5">
          <h3 className="font-bold text-foreground">Personal Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1.5">
                <Mail className="w-3 h-3" /> Email
              </label>
              {isEditing ? (
                <Input value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className="bg-secondary/30 border-border/50" />
              ) : (
                <p className="text-sm font-medium text-foreground">{profile.email}</p>
              )}
            </div>
            <div>
              <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1.5">
                <Phone className="w-3 h-3" /> Phone
              </label>
              {isEditing ? (
                <Input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="bg-secondary/30 border-border/50" />
              ) : (
                <p className="text-sm font-medium text-foreground">{profile.phone}</p>
              )}
            </div>
            <div>
              <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1.5">
                <MapPin className="w-3 h-3" /> Location
              </label>
              {isEditing ? (
                <Input value={profile.location} onChange={(e) => setProfile({ ...profile, location: e.target.value })} className="bg-secondary/30 border-border/50" />
              ) : (
                <p className="text-sm font-medium text-foreground">{profile.location}</p>
              )}
            </div>
            <div>
              <label className="text-xs text-muted-foreground flex items-center gap-1 mb-1.5">
                <Calendar className="w-3 h-3" /> Member Since
              </label>
              <p className="text-sm font-medium text-foreground">{profile.joinDate}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Addresses */}
      <Card className="glass-card">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-foreground">Saved Addresses</h3>
            <Button variant="outline-glow" size="sm" className="text-xs">Add New</Button>
          </div>
          {[
            { type: "Home", address: "123 Market St, Apt 4B, San Francisco, CA 94105", default: true },
            { type: "Office", address: "456 Howard St, Suite 200, San Francisco, CA 94103", default: false },
          ].map((addr) => (
            <div key={addr.type} className="flex items-start justify-between py-3 border-b border-border/30 last:border-0">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-foreground">{addr.type}</p>
                  {addr.default && <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px] h-4 px-1.5">Default</Badge>}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{addr.address}</p>
              </div>
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">Edit</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfilePage;
