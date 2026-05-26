import { useState } from "react";
import { motion } from "motion/react";
import { CreditCard, Building2, Smartphone, Check } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { useNavigate } from "react-router";

export function CheckoutPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("card");

  const cartTotal = 1147;

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Checkout</h1>
          
          {/* Progress Steps */}
          <div className="flex items-center space-x-4">
            {[
              { num: 1, label: "Shipping" },
              { num: 2, label: "Payment" },
              { num: 3, label: "Review" },
            ].map((s, index) => (
              <div key={s.num} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                    step >= s.num
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  {step > s.num ? <Check className="w-5 h-5" /> : s.num}
                </div>
                <span className="ml-2 font-semibold">{s.label}</span>
                {index < 2 && <div className="w-12 h-0.5 bg-border mx-4" />}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass rounded-3xl p-8"
              >
                <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>First Name</Label>
                      <Input className="rounded-xl bg-input-background border-border" />
                    </div>
                    <div className="space-y-2">
                      <Label>Last Name</Label>
                      <Input className="rounded-xl bg-input-background border-border" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input type="email" className="rounded-xl bg-input-background border-border" />
                  </div>

                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input type="tel" className="rounded-xl bg-input-background border-border" />
                  </div>

                  <div className="space-y-2">
                    <Label>Street Address</Label>
                    <Input className="rounded-xl bg-input-background border-border" />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>City</Label>
                      <Input className="rounded-xl bg-input-background border-border" />
                    </div>
                    <div className="space-y-2">
                      <Label>Province</Label>
                      <Input className="rounded-xl bg-input-background border-border" />
                    </div>
                    <div className="space-y-2">
                      <Label>Postal Code</Label>
                      <Input className="rounded-xl bg-input-background border-border" />
                    </div>
                  </div>

                  <Button
                    type="button"
                    size="lg"
                    className="w-full rounded-xl gradient-gold glow-gold h-14"
                    onClick={() => setStep(2)}
                  >
                    Continue to Payment
                  </Button>
                </form>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass rounded-3xl p-8"
              >
                <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
                
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4 mb-6">
                  <div
                    className={`glass-light rounded-2xl p-6 cursor-pointer transition-all ${
                      paymentMethod === "card" ? "border-2 border-primary" : ""
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <RadioGroupItem value="card" id="card" />
                      <CreditCard className="w-6 h-6 text-primary" />
                      <Label htmlFor="card" className="flex-1 cursor-pointer">
                        <div className="font-semibold">Credit / Debit Card</div>
                        <div className="text-sm text-muted-foreground">Visa, Mastercard, Amex</div>
                      </Label>
                    </div>
                  </div>

                  <div
                    className={`glass-light rounded-2xl p-6 cursor-pointer transition-all ${
                      paymentMethod === "eft" ? "border-2 border-primary" : ""
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <RadioGroupItem value="eft" id="eft" />
                      <Building2 className="w-6 h-6 text-primary" />
                      <Label htmlFor="eft" className="flex-1 cursor-pointer">
                        <div className="font-semibold">Instant EFT</div>
                        <div className="text-sm text-muted-foreground">Pay directly from your bank</div>
                      </Label>
                    </div>
                  </div>

                  <div
                    className={`glass-light rounded-2xl p-6 cursor-pointer transition-all ${
                      paymentMethod === "mobile" ? "border-2 border-primary" : ""
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <RadioGroupItem value="mobile" id="mobile" />
                      <Smartphone className="w-6 h-6 text-primary" />
                      <Label htmlFor="mobile" className="flex-1 cursor-pointer">
                        <div className="font-semibold">Mobile Payment</div>
                        <div className="text-sm text-muted-foreground">SnapScan, Zapper, etc.</div>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>

                {paymentMethod === "card" && (
                  <div className="space-y-4 mb-6">
                    <div className="space-y-2">
                      <Label>Card Number</Label>
                      <Input placeholder="1234 5678 9012 3456" className="rounded-xl bg-input-background border-border" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Expiry Date</Label>
                        <Input placeholder="MM/YY" className="rounded-xl bg-input-background border-border" />
                      </div>
                      <div className="space-y-2">
                        <Label>CVV</Label>
                        <Input placeholder="123" className="rounded-xl bg-input-background border-border" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex space-x-4">
                  <Button
                    type="button"
                    size="lg"
                    variant="outline"
                    className="flex-1 rounded-xl border-border h-14"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    className="flex-1 rounded-xl gradient-gold glow-gold h-14"
                    onClick={() => setStep(3)}
                  >
                    Review Order
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass rounded-3xl p-8"
              >
                <h2 className="text-2xl font-bold mb-6">Order Review</h2>
                
                <div className="space-y-6 mb-8">
                  <div className="glass-light rounded-2xl p-6">
                    <h3 className="font-semibold mb-2">Shipping To</h3>
                    <p className="text-muted-foreground">
                      John Doe<br />
                      123 Main Street<br />
                      Sandton, Gauteng 2196<br />
                      +27 11 234 5678
                    </p>
                  </div>

                  <div className="glass-light rounded-2xl p-6">
                    <h3 className="font-semibold mb-2">Payment Method</h3>
                    <p className="text-muted-foreground">
                      {paymentMethod === "card" && "Credit/Debit Card ending in ••••3456"}
                      {paymentMethod === "eft" && "Instant EFT"}
                      {paymentMethod === "mobile" && "Mobile Payment"}
                    </p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button
                    type="button"
                    size="lg"
                    variant="outline"
                    className="flex-1 rounded-xl border-border h-14"
                    onClick={() => setStep(2)}
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    className="flex-1 rounded-xl gradient-gold glow-gold h-14"
                    onClick={() => navigate("/orders/123")}
                  >
                    Place Order
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass rounded-3xl p-8 sticky top-24"
            >
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {[
                  { name: "African Print Dress", qty: 1, price: 599 },
                  { name: "Leather Wallet", qty: 2, price: 698 },
                  { name: "Rooibos Tea Set", qty: 1, price: 199 },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.qty}</p>
                    </div>
                    <span className="font-semibold">R{item.price}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-6 space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>R{cartTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-secondary">FREE</span>
                </div>
                <div className="flex justify-between text-xl font-bold pt-3 border-t border-border">
                  <span>Total</span>
                  <span className="text-primary">R{cartTotal}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
