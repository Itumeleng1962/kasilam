import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router";
import {
  TrendingUp,
  Users,
  ShoppingBag,
  Building2,
  BarChart3,
  Globe,
  Shield,
  Zap,
  ArrowRight,
  Star,
  CheckCircle2,
} from "lucide-react";
import { StatCard } from "../components/stat-card";
import { ProductCard } from "../components/product-card";
import { BusinessCard } from "../components/business-card";

export function HomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: ShoppingBag,
      title: "Digital Marketplace",
      description: "Buy and sell products with secure payment integration",
    },
    {
      icon: Building2,
      title: "Business Directory",
      description: "Connect with verified local businesses and service providers",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Track your business growth with real-time insights",
    },
    {
      icon: Users,
      title: "Community Network",
      description: "Join a thriving ecosystem of entrepreneurs and investors",
    },
    {
      icon: Shield,
      title: "Secure Payments",
      description: "Bank-grade security for all transactions",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Expand your business beyond local boundaries",
    },
  ];

  const stats = [
    { label: "Active Businesses", value: "5,000+", icon: Building2 },
    { label: "Monthly Transactions", value: "R2.5M", icon: TrendingUp },
    { label: "Community Members", value: "25,000+", icon: Users },
    { label: "Products Listed", value: "15,000+", icon: ShoppingBag },
  ];

  const testimonials = [
    {
      name: "Thabo Mokwena",
      role: "Fashion Retailer",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      content: "KASILAM transformed my small clothing business into a thriving enterprise. The platform is intuitive and the support is exceptional.",
      rating: 5,
    },
    {
      name: "Lindiwe Ndlovu",
      role: "Beauty Products Supplier",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      content: "I've tripled my revenue since joining KASILAM. The investor connections and analytics tools are game-changers.",
      rating: 5,
    },
    {
      name: "Sipho Mahlangu",
      role: "Tech Entrepreneur",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      content: "The most comprehensive business platform I've used. It's like having a business partner that never sleeps.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/5" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full glass-light mb-6">
                <Zap className="w-4 h-4 text-primary mr-2" />
                <span className="text-sm text-foreground">South Africa's Premier Business Network</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Empowering{" "}
                <span className="text-primary">Kasi Businesses</span> Through Digital Innovation
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Join the ecosystem where entrepreneurs, investors, and customers connect. 
                Build, grow, and scale your business with premium tools and community support.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="rounded-2xl gradient-gold glow-gold text-lg px-8 py-6"
                  onClick={() => navigate("/business/onboarding")}
                >
                  Join Ecosystem
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-2xl border-border text-lg px-8 py-6"
                  onClick={() => navigate("/marketplace")}
                >
                  Explore Marketplace
                </Button>
              </div>

              <div className="flex items-center space-x-8 mt-12">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-12 h-12 rounded-full border-2 border-background bg-muted"
                      style={{
                        backgroundImage: `url(https://images.unsplash.com/photo-${1500000000000 + i * 1000000}?w=100&h=100&fit=crop)`,
                        backgroundSize: "cover",
                      }}
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center space-x-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Trusted by <span className="text-foreground font-semibold">25,000+</span> entrepreneurs
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="glass rounded-3xl p-8 backdrop-blur-xl">
                <img
                  src="https://placehold.co/600x400/eeeeee/999999?text=Placeholder"
                  alt="Business Dashboard"
                  className="rounded-2xl w-full"
                />
              </div>
              
              {/* Floating Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 backdrop-blur-xl"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl gradient-emerald flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Revenue Growth</p>
                    <p className="text-xl font-bold text-secondary">+245%</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute -top-6 -right-6 glass rounded-2xl p-4 backdrop-blur-xl"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center">
                    <Users className="w-6 h-6 text-background" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">New Members</p>
                    <p className="text-xl font-bold text-primary">+1,200</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex w-16 h-16 rounded-2xl gradient-gold items-center justify-center mb-4">
                  <stat.icon className="w-8 h-8 text-background" />
                </div>
                <h3 className="text-4xl font-bold text-foreground mb-2">{stat.value}</h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Everything You Need to <span className="text-primary">Succeed</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                A complete business ecosystem designed for African entrepreneurs
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-8 hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 rounded-xl gradient-emerald flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">Featured Businesses</h2>
              <p className="text-muted-foreground">Discover verified businesses in your area</p>
            </div>
            <Button
              variant="outline"
              className="rounded-xl border-border"
              onClick={() => navigate("/directory")}
            >
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <BusinessCard
              name="Ubuntu Fashion House"
              category="Fashion & Apparel"
              description="Premium African-inspired clothing and accessories for the modern professional"
              image="https://placehold.co/600x400/eeeeee/999999?text=Placeholder"
              rating={4.8}
              location="Soweto, Johannesburg"
              verified
              phone="+27 11 234 5678"
            />
            <BusinessCard
              name="TechHub Solutions"
              category="Technology Services"
              description="Digital transformation and software development for SMEs across South Africa"
              image="https://placehold.co/600x400/eeeeee/999999?text=Placeholder"
              rating={4.9}
              location="Sandton, Johannesburg"
              verified
              phone="+27 11 345 6789"
            />
            <BusinessCard
              name="Mama's Kitchen Catering"
              category="Food & Beverage"
              description="Authentic South African cuisine for events, parties, and corporate functions"
              image="https://placehold.co/600x400/eeeeee/999999?text=Placeholder"
              rating={5.0}
              location="Alexandra, Johannesburg"
              verified
              phone="+27 11 456 7890"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Our Community Says</h2>
            <p className="text-xl text-muted-foreground">
              Real stories from real entrepreneurs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-8"
              >
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of entrepreneurs who are already growing with KASILAM
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="rounded-2xl gradient-gold glow-gold text-lg px-8 py-6"
                  onClick={() => navigate("/business/onboarding")}
                >
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-2xl border-border text-lg px-8 py-6"
                  onClick={() => navigate("/contact")}
                >
                  Contact Sales
                </Button>
              </div>

              <div className="flex items-center justify-center space-x-8 mt-12">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  <span className="text-sm text-muted-foreground">No setup fees</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  <span className="text-sm text-muted-foreground">Free for 30 days</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                  <span className="text-sm text-muted-foreground">Cancel anytime</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
