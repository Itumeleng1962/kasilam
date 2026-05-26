import { useState } from "react";
import { motion } from "motion/react";
import { Building2, Upload, Check } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { useNavigate } from "react-router";

export function BusinessOnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex w-20 h-20 rounded-2xl gradient-gold items-center justify-center mb-6">
            <Building2 className="w-10 h-10 text-background" />
          </div>
          <h1 className="text-5xl font-bold mb-4">Welcome to KASILAM</h1>
          <p className="text-xl text-muted-foreground">
            Let's set up your business in just a few steps
          </p>
        </motion.div>

        {/* Progress */}
        <div className="flex items-center justify-center space-x-4 mb-12">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  step >= s
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {step > s ? <Check className="w-5 h-5" /> : s}
              </div>
              {s < 4 && <div className={`w-16 h-1 mx-2 ${step > s ? "bg-primary" : "bg-muted"}`} />}
            </div>
          ))}
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass rounded-3xl p-8"
        >
          {step === 1 && (
            <div>
              <h2 className="text-3xl font-bold mb-6">Business Information</h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label>Business Name</Label>
                  <Input placeholder="Enter your business name" className="rounded-xl bg-input-background border-border" />
                </div>
                <div className="space-y-2">
                  <Label>Business Category</Label>
                  <Select>
                    <SelectTrigger className="rounded-xl bg-input-background border-border">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fashion">Fashion & Apparel</SelectItem>
                      <SelectItem value="electronics">Electronics</SelectItem>
                      <SelectItem value="food">Food & Beverage</SelectItem>
                      <SelectItem value="beauty">Beauty & Health</SelectItem>
                      <SelectItem value="home">Home & Living</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Business Description</Label>
                  <Textarea
                    placeholder="Tell us about your business..."
                    className="rounded-xl bg-input-background border-border min-h-[120px]"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Registration Number</Label>
                    <Input placeholder="Optional" className="rounded-xl bg-input-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label>VAT Number</Label>
                    <Input placeholder="Optional" className="rounded-xl bg-input-background border-border" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-3xl font-bold mb-6">Contact & Location</h2>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input placeholder="+27 11 234 5678" className="rounded-xl bg-input-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input type="email" placeholder="business@example.com" className="rounded-xl bg-input-background border-border" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Street Address</Label>
                  <Input placeholder="123 Main Street" className="rounded-xl bg-input-background border-border" />
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>City</Label>
                    <Input placeholder="Johannesburg" className="rounded-xl bg-input-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label>Province</Label>
                    <Select>
                      <SelectTrigger className="rounded-xl bg-input-background border-border">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gauteng">Gauteng</SelectItem>
                        <SelectItem value="western-cape">Western Cape</SelectItem>
                        <SelectItem value="kwazulu-natal">KwaZulu-Natal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Postal Code</Label>
                    <Input placeholder="2000" className="rounded-xl bg-input-background border-border" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-3xl font-bold mb-6">Branding</h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label>Business Logo</Label>
                  <div className="border-2 border-dashed border-border rounded-2xl p-12 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-2">Click to upload or drag and drop</p>
                    <p className="text-sm text-muted-foreground">PNG, JPG up to 5MB</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Cover Banner</Label>
                  <div className="border-2 border-dashed border-border rounded-2xl p-12 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-2">Click to upload or drag and drop</p>
                    <p className="text-sm text-muted-foreground">Recommended size: 1200x400px</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-3xl font-bold mb-6">Banking Details</h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label>Bank Name</Label>
                  <Select>
                    <SelectTrigger className="rounded-xl bg-input-background border-border">
                      <SelectValue placeholder="Select your bank" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="absa">ABSA</SelectItem>
                      <SelectItem value="fnb">FNB</SelectItem>
                      <SelectItem value="standard">Standard Bank</SelectItem>
                      <SelectItem value="nedbank">Nedbank</SelectItem>
                      <SelectItem value="capitec">Capitec</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Account Holder Name</Label>
                  <Input placeholder="As it appears on your account" className="rounded-xl bg-input-background border-border" />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Account Number</Label>
                    <Input placeholder="1234567890" className="rounded-xl bg-input-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label>Branch Code</Label>
                    <Input placeholder="123456" className="rounded-xl bg-input-background border-border" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Account Type</Label>
                  <Select>
                    <SelectTrigger className="rounded-xl bg-input-background border-border">
                      <SelectValue placeholder="Select account type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cheque">Cheque/Current</SelectItem>
                      <SelectItem value="savings">Savings</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          <div className="flex space-x-4 mt-8">
            {step > 1 && (
              <Button
                size="lg"
                variant="outline"
                className="flex-1 rounded-xl border-border"
                onClick={() => setStep(step - 1)}
              >
                Back
              </Button>
            )}
            {step < 4 ? (
              <Button
                size="lg"
                className="flex-1 rounded-xl gradient-gold glow-gold"
                onClick={() => setStep(step + 1)}
              >
                Continue
              </Button>
            ) : (
              <Button
                size="lg"
                className="flex-1 rounded-xl gradient-gold glow-gold"
                onClick={() => navigate("/business/dashboard")}
              >
                Complete Setup
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
