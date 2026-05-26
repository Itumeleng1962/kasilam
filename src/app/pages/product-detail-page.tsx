import { useState } from "react";
import { motion } from "motion/react";
import { useParams, useNavigate } from "react-router";
import { Star, Heart, ShoppingCart, Share2, MapPin, Truck, Shield, RotateCcw, Check } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Avatar } from "../components/ui/avatar";
import { ProductCard } from "../components/product-card";

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const product = {
    name: "African Print Dress - Ankara Style",
    price: 599,
    originalPrice: 899,
    rating: 4.8,
    reviews: 124,
    sold: 456,
    images: [
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
    ],
    description: "This stunning Ankara print dress blends traditional African patterns with contemporary design. Perfect for both casual and formal occasions, it features vibrant colors and a comfortable fit that celebrates African heritage.",
    seller: {
      name: "Ubuntu Fashion House",
      rating: 4.9,
      joined: "2023",
      products: 234,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
    },
    specifications: {
      Material: "100% Cotton Ankara Print",
      Sizes: "S, M, L, XL, XXL",
      Care: "Machine wash cold, hang dry",
      Origin: "Made in South Africa",
    },
  };

  const relatedProducts = [
    {
      id: "2",
      name: "Traditional Beaded Necklace",
      price: 279,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.7,
      reviews: 134,
      seller: "Traditional Crafts",
    },
    {
      id: "3",
      name: "Handwoven Basket Set",
      price: 349,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.8,
      reviews: 98,
      seller: "Artisan Collective",
    },
    {
      id: "4",
      name: "African Print Scarf",
      price: 189,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.9,
      reviews: 156,
      seller: "Ubuntu Fashion House",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass rounded-3xl overflow-hidden mb-4"
            >
              <div className="aspect-square bg-muted">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? "border-primary"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Badge className="gradient-gold border-0">Best Seller</Badge>
              <Badge variant="outline">In Stock</Badge>
            </div>

            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? "fill-primary text-primary"
                        : "text-muted"
                    }`}
                  />
                ))}
                <span className="ml-2 font-semibold">{product.rating}</span>
              </div>
              <span className="text-muted-foreground">({product.reviews} reviews)</span>
              <span className="text-muted-foreground">• {product.sold} sold</span>
            </div>

            <div className="flex items-baseline space-x-4 mb-8">
              <span className="text-5xl font-bold text-primary">R{product.price}</span>
              <span className="text-2xl text-muted-foreground line-through">
                R{product.originalPrice}
              </span>
              <Badge variant="outline" className="text-secondary border-secondary">
                33% OFF
              </Badge>
            </div>

            <div className="glass rounded-2xl p-6 mb-6">
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={product.seller.image}
                  alt={product.seller.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold">{product.seller.name}</h3>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span>{product.seller.rating}</span>
                    <span>• {product.seller.products} products</span>
                  </div>
                </div>
                <Button variant="outline" className="rounded-xl border-border">
                  Visit Store
                </Button>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Truck className="w-5 h-5 text-secondary" />
                <span>Free delivery for orders over R500</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <RotateCcw className="w-5 h-5 text-secondary" />
                <span>30-day returns policy</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Shield className="w-5 h-5 text-secondary" />
                <span>Secure payment & buyer protection</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 hover:bg-muted transition-colors"
                >
                  -
                </button>
                <span className="px-6 py-3 border-x border-border">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 hover:bg-muted transition-colors"
                >
                  +
                </button>
              </div>
              <span className="text-muted-foreground">Available: 24 items</span>
            </div>

            <div className="flex space-x-4 mb-6">
              <Button size="lg" className="flex-1 rounded-xl gradient-gold glow-gold h-14">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline" className="rounded-xl border-border h-14">
                <Heart className="w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-xl border-border h-14">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>

            <Button
              size="lg"
              variant="outline"
              className="w-full rounded-xl border-border h-14"
              onClick={() => navigate("/checkout")}
            >
              Buy Now
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 mb-16"
        >
          <Tabs defaultValue="description">
            <TabsList className="mb-6">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({product.reviews})</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="text-muted-foreground leading-relaxed">
              <p className="mb-4">{product.description}</p>
              <p>
                Handmade with care by skilled artisans at Ubuntu Fashion House, this dress represents
                the perfect blend of tradition and modernity. Each piece is unique, celebrating the
                rich heritage of African textile art while meeting contemporary fashion standards.
              </p>
            </TabsContent>
            <TabsContent value="specifications">
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-secondary shrink-0" />
                    <div>
                      <span className="font-semibold">{key}:</span>{" "}
                      <span className="text-muted-foreground">{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="reviews">
              <div className="space-y-6">
                {[
                  {
                    name: "Zanele M.",
                    rating: 5,
                    date: "2 days ago",
                    comment: "Absolutely beautiful! The fabric is high quality and the fit is perfect. I've received so many compliments.",
                  },
                  {
                    name: "Thandi K.",
                    rating: 5,
                    date: "1 week ago",
                    comment: "Love this dress! True to size and the colors are even more vibrant in person. Will definitely order more.",
                  },
                  {
                    name: "Precious N.",
                    rating: 4,
                    date: "2 weeks ago",
                    comment: "Great dress, beautiful pattern. Only wish it came in more colors. Still very happy with my purchase!",
                  },
                ].map((review, index) => (
                  <div key={index} className="border-b border-border pb-6 last:border-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{review.name}</h4>
                        <div className="flex items-center space-x-1 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? "fill-primary text-primary"
                                  : "text-muted"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground">{review.date}</span>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Related Products */}
        <div>
          <h2 className="text-3xl font-bold mb-8">You May Also Like</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
