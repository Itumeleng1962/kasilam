import { motion } from "motion/react";
import { useParams } from "react-router";
import { Package, Truck, CheckCircle, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "../components/ui/button";

export function OrderTrackingPage() {
  const { id } = useParams();

  const order = {
    id: "ORD-2024-" + id,
    date: "May 24, 2026",
    status: "In Transit",
    estimatedDelivery: "May 27, 2026",
    items: [
      {
        name: "African Print Dress - Ankara Style",
        qty: 1,
        price: 599,
        image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      },
      {
        name: "Handcrafted Leather Wallet",
        qty: 2,
        price: 698,
        image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      },
    ],
  };

  const timeline = [
    { status: "Order Placed", date: "May 24, 10:30 AM", completed: true },
    { status: "Payment Confirmed", date: "May 24, 10:31 AM", completed: true },
    { status: "Processing", date: "May 24, 2:15 PM", completed: true },
    { status: "Shipped", date: "May 25, 9:00 AM", completed: true },
    { status: "In Transit", date: "May 25, 2:30 PM", completed: true, current: true },
    { status: "Out for Delivery", date: "Expected May 27", completed: false },
    { status: "Delivered", date: "Expected May 27", completed: false },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Track Your Order</h1>
          <p className="text-muted-foreground">Order #{order.id}</p>
        </motion.div>

        {/* Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-3xl p-8 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">{order.status}</h2>
              <p className="text-muted-foreground">
                Estimated delivery: <span className="text-primary font-semibold">{order.estimatedDelivery}</span>
              </p>
            </div>
            <div className="w-16 h-16 rounded-2xl gradient-emerald flex items-center justify-center">
              <Truck className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Progress Bar */}
          <div className="relative">
            <div className="absolute top-6 left-0 right-0 h-1 bg-border" />
            <div
              className="absolute top-6 left-0 h-1 gradient-gold transition-all duration-1000"
              style={{ width: "71%" }}
            />
            <div className="relative flex justify-between">
              {timeline.map((step, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      step.completed
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    } ${step.current ? "ring-4 ring-primary/30" : ""}`}
                  >
                    {step.completed ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <div className="w-3 h-3 rounded-full bg-current" />
                    )}
                  </div>
                  <div className="mt-3 text-center hidden md:block">
                    <p className={`text-sm font-semibold ${step.completed ? "text-foreground" : "text-muted-foreground"}`}>
                      {step.status}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="md:hidden mt-8 space-y-3">
            {timeline.map((step, index) => (
              <div
                key={index}
                className={`flex items-center space-x-3 p-3 rounded-xl ${
                  step.current ? "bg-primary/10" : ""
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    step.completed
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step.completed ? <CheckCircle className="w-5 h-5" /> : <div className="w-2 h-2 rounded-full bg-current" />}
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{step.status}</p>
                  <p className="text-sm text-muted-foreground">{step.date}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Delivery Info */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-background" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Delivery Address</h3>
                <p className="text-muted-foreground">
                  John Doe<br />
                  123 Main Street<br />
                  Sandton, Gauteng 2196
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl gradient-emerald flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Contact Info</h3>
                <p className="text-muted-foreground">
                  Phone: +27 11 234 5678<br />
                  Email: john@example.com
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Order Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-3xl p-8"
        >
          <h2 className="text-2xl font-bold mb-6">Order Items</h2>
          <div className="space-y-4">
            {order.items.map((item, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 glass-light rounded-2xl">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">Quantity: {item.qty}</p>
                </div>
                <span className="text-xl font-bold text-primary">R{item.price}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
            <span className="text-xl font-bold">Total</span>
            <span className="text-3xl font-bold text-primary">R1,297</span>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 mt-8"
        >
          <Button size="lg" variant="outline" className="flex-1 rounded-xl border-border">
            Contact Seller
          </Button>
          <Button size="lg" variant="outline" className="flex-1 rounded-xl border-border">
            Need Help?
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
