import { useState } from "react";
import { motion } from "motion/react";
import { Search, SlidersHorizontal, Grid3x3, List } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";
import { Label } from "../components/ui/label";
import { Slider } from "../components/ui/slider";
import { ProductCard } from "../components/product-card";

export function ProductBrowsePage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [priceRange, setPriceRange] = useState([0, 5000]);

  const products = Array.from({ length: 12 }, (_, i) => ({
    id: `${i + 1}`,
    name: [
      "African Print Dress - Ankara Style",
      "Handcrafted Leather Wallet",
      "Organic Rooibos Tea Set",
      "Smart Home Security Camera",
      "Natural Shea Butter Body Cream",
      "Wireless Bluetooth Earbuds",
      "Geometric Wall Art Canvas",
      "Premium Coffee Beans - Ethiopian",
      "Traditional Beaded Necklace",
      "Bamboo Cutting Board Set",
      "Artisan Ceramic Mug",
      "Essential Oil Diffuser",
    ][i],
    price: [599, 349, 199, 1299, 159, 899, 449, 229, 279, 189, 149, 399][i],
    image: [
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
    ][i],
    rating: [4.8, 4.9, 5.0, 4.7, 4.9, 4.6, 4.8, 5.0, 4.7, 4.8, 4.9, 4.6][i],
    reviews: [124, 89, 203, 156, 267, 432, 91, 178, 134, 98, 156, 203][i],
    seller: [
      "Ubuntu Fashion House",
      "Kasi Crafts Co.",
      "Heritage Tea Company",
      "TechHub Solutions",
      "Afro Beauty Essentials",
      "Digital Zone",
      "Artisan Collective",
      "Bean & Brew",
      "Traditional Crafts",
      "Eco Home Goods",
      "Ceramic Studio",
      "Wellness Hub",
    ][i],
  }));

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="glass rounded-2xl p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Filters</h2>
                <Button variant="ghost" size="sm">Clear</Button>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Categories</h3>
                <div className="space-y-2">
                  {["All Products", "Fashion", "Electronics", "Beauty", "Home & Living", "Food & Beverage"].map((cat) => (
                    <div key={cat} className="flex items-center space-x-2">
                      <Checkbox id={cat} />
                      <Label htmlFor={cat} className="cursor-pointer text-sm">
                        {cat}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Price Range</h3>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  min={0}
                  max={5000}
                  step={50}
                  className="mb-4"
                />
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>R{priceRange[0]}</span>
                  <span>R{priceRange[1]}</span>
                </div>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Rating</h3>
                <div className="space-y-2">
                  {[5, 4, 3].map((rating) => (
                    <div key={rating} className="flex items-center space-x-2">
                      <Checkbox id={`rating-${rating}`} />
                      <Label htmlFor={`rating-${rating}`} className="cursor-pointer text-sm">
                        {rating}+ Stars
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Seller Type */}
              <div>
                <h3 className="font-semibold mb-3">Seller Type</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="verified" />
                    <Label htmlFor="verified" className="cursor-pointer text-sm">
                      Verified Sellers
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="premium" />
                    <Label htmlFor="premium" className="cursor-pointer text-sm">
                      Premium Sellers
                    </Label>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search and Sort Bar */}
            <div className="glass rounded-2xl p-4 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search products..."
                    className="pl-12 h-12 rounded-xl bg-input-background border-border"
                  />
                </div>
                <Select defaultValue="popular">
                  <SelectTrigger className="w-full md:w-48 h-12 rounded-xl bg-input-background border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex border border-border rounded-xl overflow-hidden">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                    className="rounded-none"
                  >
                    <Grid3x3 className="w-5 h-5" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                    className="rounded-none"
                  >
                    <List className="w-5 h-5" />
                  </Button>
                </div>
                <Button variant="outline" className="lg:hidden h-12 rounded-xl border-border">
                  <SlidersHorizontal className="w-5 h-5 mr-2" />
                  Filters
                </Button>
              </div>
            </div>

            {/* Results Header */}
            <div className="mb-6">
              <p className="text-muted-foreground">
                Showing <span className="text-foreground font-semibold">{products.length}</span> of 2,456 products
              </p>
            </div>

            {/* Products Grid */}
            <div className={viewMode === "grid" ? "grid sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}>
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ProductCard {...product} />
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex items-center justify-center space-x-2">
              <Button variant="outline" className="rounded-xl border-border">
                Previous
              </Button>
              {[1, 2, 3, 4, 5].map((page) => (
                <Button
                  key={page}
                  variant={page === 1 ? "default" : "outline"}
                  className="rounded-xl w-12 h-12"
                >
                  {page}
                </Button>
              ))}
              <Button variant="outline" className="rounded-xl border-border">
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
