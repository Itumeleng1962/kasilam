import { motion } from "motion/react";
import { X, Plus, Minus, ShoppingBag, ArrowRight, Tag } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { useNavigate } from "react-router";

export function CartPage() {
  const navigate = useNavigate();

  const cartItems = [
    {
      id: "1",
      name: "African Print Dress - Ankara Style",
      price: 599,
      quantity: 1,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      seller: "Ubuntu Fashion House",
    },
    {
      id: "2",
      name: "Handcrafted Leather Wallet",
      price: 349,
      quantity: 2,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      seller: "Kasi Crafts Co.",
    },
    {
      id: "3",
      name: "Organic Rooibos Tea Set",
      price: 199,
      quantity: 1,
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      seller: "Heritage Tea Company",
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Shopping Cart</h1>
          <p className="text-muted-foreground">{cartItems.length} items in your cart</p>
        </motion.div>

        {cartItems.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-2xl p-6"
                >
                  <div className="flex gap-6">
                    <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-muted">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.seller}</p>
                        </div>
                        <button className="text-muted-foreground hover:text-destructive transition-colors">
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-border rounded-xl overflow-hidden">
                          <button className="px-3 py-2 hover:bg-muted transition-colors">
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 py-2 border-x border-border">{item.quantity}</span>
                          <button className="px-3 py-2 hover:bg-muted transition-colors">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <span className="text-2xl font-bold text-primary">
                          R{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass rounded-3xl p-8 sticky top-24"
              >
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <Tag className="w-5 h-5 text-muted-foreground" />
                    <Input
                      placeholder="Enter promo code"
                      className="rounded-xl bg-input-background border-border"
                    />
                    <Button variant="outline" className="rounded-xl border-border shrink-0">
                      Apply
                    </Button>
                  </div>
                </div>

                <div className="space-y-3 py-6 border-y border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-semibold">R{subtotal}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-semibold">
                      {shipping === 0 ? <span className="text-secondary">FREE</span> : `R${shipping}`}
                    </span>
                  </div>
                  {shipping === 0 && (
                    <p className="text-sm text-secondary">🎉 You qualify for free shipping!</p>
                  )}
                </div>

                <div className="flex items-center justify-between py-6 mb-6">
                  <span className="text-xl font-bold">Total</span>
                  <span className="text-3xl font-bold text-primary">R{total}</span>
                </div>

                <Button
                  size="lg"
                  className="w-full rounded-xl gradient-gold glow-gold h-14 mb-4"
                  onClick={() => navigate("/checkout")}
                >
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="w-full rounded-xl border-border h-14"
                  onClick={() => navigate("/products")}
                >
                  Continue Shopping
                </Button>

                <div className="mt-6 p-4 bg-secondary/10 rounded-xl">
                  <p className="text-sm text-center text-muted-foreground">
                    <span className="text-secondary font-semibold">Secure Checkout</span> • Buyer Protection Guaranteed
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-3xl p-16 text-center"
          >
            <div className="inline-flex w-24 h-24 rounded-full bg-muted items-center justify-center mb-6">
              <ShoppingBag className="w-12 h-12 text-muted-foreground" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Start adding products to see them here
            </p>
            <Button size="lg" className="rounded-xl gradient-gold glow-gold" onClick={() => navigate("/products")}>
              Start Shopping
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
