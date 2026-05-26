import { ShoppingCart, Heart, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { useNavigate } from "react-router";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  rating?: number;
  reviews?: number;
  badge?: string;
  seller?: string;
}

export function ProductCard({ id, name, price, image, rating = 4.5, reviews = 0, badge, seller }: ProductCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass rounded-2xl overflow-hidden group cursor-pointer"
      onClick={() => navigate(`/product/${id}`)}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {badge && (
          <Badge className="absolute top-3 left-3 gradient-gold border-0">
            {badge}
          </Badge>
        )}
        <button
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.stopPropagation();
            // Add to wishlist
          }}
        >
          <Heart className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {seller && (
          <p className="text-xs text-muted-foreground mb-1">{seller}</p>
        )}
        <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {name}
        </h3>
        
        <div className="flex items-center space-x-1 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating) ? "fill-primary text-primary" : "text-muted"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">({reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary">R{price}</span>
          </div>
          <Button
            size="icon"
            className="rounded-xl gradient-gold glow-gold"
            onClick={(e) => {
              e.stopPropagation();
              // Add to cart
            }}
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
