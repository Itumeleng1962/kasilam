import { MapPin, Star, Phone, Mail, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";

interface BusinessCardProps {
  name: string;
  category: string;
  description: string;
  image: string;
  rating?: number;
  location: string;
  verified?: boolean;
  phone?: string;
  email?: string;
}

export function BusinessCard({
  name,
  category,
  description,
  image,
  rating = 4.5,
  location,
  verified = false,
  phone,
  email,
}: BusinessCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass rounded-2xl overflow-hidden group"
    >
      {/* Header Image */}
      <div className="relative h-40 overflow-hidden bg-gradient-emerald">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
        />
        {verified && (
          <Badge className="absolute top-3 right-3 gradient-gold border-0">
            Verified
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-bold text-lg text-foreground mb-1">{name}</h3>
            <p className="text-sm text-primary">{category}</p>
          </div>
          <div className="flex items-center space-x-1 bg-muted px-2 py-1 rounded-lg">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span className="text-sm font-semibold">{rating}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mr-2 text-secondary" />
            {location}
          </div>
          {phone && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Phone className="w-4 h-4 mr-2 text-secondary" />
              {phone}
            </div>
          )}
        </div>

        <div className="flex space-x-2">
          <Button variant="outline" className="flex-1 rounded-xl border-border">
            View Profile
          </Button>
          <Button className="flex-1 rounded-xl gradient-gold glow-gold">
            <ExternalLink className="w-4 h-4 mr-2" />
            Visit Store
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
