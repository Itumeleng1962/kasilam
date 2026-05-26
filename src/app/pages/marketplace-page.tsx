import { useState } from "react";
import { motion } from "motion/react";
import { Search, Filter, SlidersHorizontal, TrendingUp, Zap } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Badge } from "../components/ui/badge";
import { ProductCard } from "../components/product-card";

export function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    "All Products",
    "Fashion & Apparel",
    "Electronics",
    "Home & Living",
    "Beauty & Health",
    "Food & Beverage",
    "Services",
    "Crafts & Art",
  ];

  const featuredProducts = [
    {
      id: "1",
      name: "African Print Dress - Ankara Style",
      price: 599,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.8,
      reviews: 124,
      badge: "Trending",
      seller: "Ubuntu Fashion House",
    },
    {
      id: "2",
      name: "Handcrafted Leather Wallet",
      price: 349,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.9,
      reviews: 89,
      badge: "Best Seller",
      seller: "Kasi Crafts Co.",
    },
    {
      id: "3",
      name: "Organic Rooibos Tea Set",
      price: 199,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 5.0,
      reviews: 203,
      seller: "Heritage Tea Company",
    },
    {
      id: "4",
      name: "Smart Home Security Camera",
      price: 1299,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.7,
      reviews: 156,
      badge: "New",
      seller: "TechHub Solutions",
    },
    {
      id: "5",
      name: "Natural Shea Butter Body Cream",
      price: 159,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.9,
      reviews: 267,
      seller: "Afro Beauty Essentials",
    },
    {
      id: "6",
      name: "Wireless Bluetooth Earbuds",
      price: 899,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.6,
      reviews: 432,
      badge: "Sale",
      seller: "Digital Zone",
    },
    {
      id: "7",
      name: "Geometric Wall Art Canvas",
      price: 449,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.8,
      reviews: 91,
      seller: "Artisan Collective",
    },
    {
      id: "8",
      name: "Premium Coffee Beans - Ethiopian",
      price: 229,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 5.0,
      reviews: 178,
      seller: "Bean & Brew",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">
            Discover Amazing <span className="text-primary">Products</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Shop from thousands of verified businesses across South Africa
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for products, businesses, or categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 rounded-xl bg-input-background border-border"
              />
            </div>
            <Select>
              <SelectTrigger className="w-full md:w-48 h-12 rounded-xl bg-input-background border-border">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category.toLowerCase()}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" className="h-12 rounded-xl border-border">
              <SlidersHorizontal className="w-5 h-5 mr-2" />
              Filters
            </Button>
          </div>
        </motion.div>

        {/* Category Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {categories.map((category) => (
            <Badge
              key={category}
              variant="outline"
              className="px-4 py-2 rounded-xl cursor-pointer hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
            >
              {category}
            </Badge>
          ))}
        </motion.div>

        {/* Flash Sale Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="gradient-gold rounded-2xl p-8 mb-12 relative overflow-hidden"
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Zap className="w-6 h-6 text-background" />
                  <h3 className="text-2xl font-bold text-background">Flash Sale!</h3>
                </div>
                <p className="text-background/80">Up to 50% off on selected items</p>
              </div>
              <Button size="lg" variant="secondary" className="rounded-xl">
                Shop Now
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Featured Products</h2>
            <Select>
              <SelectTrigger className="w-48 rounded-xl bg-input-background border-border">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="text-center py-8">
          <Button size="lg" variant="outline" className="rounded-xl border-border">
            Load More Products
          </Button>
        </div>

        {/* Trending Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h2 className="text-3xl font-bold mb-8">Trending Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Fashion", image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder", count: "2,345 items" },
              { name: "Electronics", image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder", count: "1,234 items" },
              { name: "Beauty", image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder", count: "3,456 items" },
              { name: "Home Decor", image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder", count: "987 items" },
            ].map((category) => (
              <div
                key={category.name}
                className="glass rounded-2xl overflow-hidden group cursor-pointer hover:shadow-xl transition-all"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-foreground mb-1">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.count}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
