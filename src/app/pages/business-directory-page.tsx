import { useState } from "react";
import { motion } from "motion/react";
import { Search, MapPin, Filter, Building2, Star } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Badge } from "../components/ui/badge";
import { BusinessCard } from "../components/business-card";

export function BusinessDirectoryPage() {
  const businesses = [
    {
      name: "Ubuntu Fashion House",
      category: "Fashion & Apparel",
      description: "Premium African-inspired clothing and accessories for the modern professional. We blend traditional patterns with contemporary design.",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.8,
      location: "Soweto, Johannesburg",
      verified: true,
      phone: "+27 11 234 5678",
      email: "info@ubuntu fashion.co.za",
    },
    {
      name: "TechHub Solutions",
      category: "Technology Services",
      description: "Digital transformation and software development for SMEs across South Africa. Building the future of African tech.",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.9,
      location: "Sandton, Johannesburg",
      verified: true,
      phone: "+27 11 345 6789",
      email: "hello@techhub.co.za",
    },
    {
      name: "Mama's Kitchen Catering",
      category: "Food & Beverage",
      description: "Authentic South African cuisine for events, parties, and corporate functions. Taste the love in every dish.",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 5.0,
      location: "Alexandra, Johannesburg",
      verified: true,
      phone: "+27 11 456 7890",
      email: "bookings@mamaskitchen.co.za",
    },
    {
      name: "Green Energy Solutions",
      category: "Renewable Energy",
      description: "Solar panel installation and maintenance services for homes and businesses. Powering a sustainable future.",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.7,
      location: "Pretoria, Gauteng",
      verified: true,
      phone: "+27 12 345 6789",
    },
    {
      name: "Afro Beauty Essentials",
      category: "Beauty & Wellness",
      description: "Natural and organic beauty products made from African ingredients. Embrace your natural beauty.",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.9,
      location: "Durban, KwaZulu-Natal",
      verified: true,
      phone: "+27 31 234 5678",
    },
    {
      name: "Digital Marketing Agency",
      category: "Marketing & Advertising",
      description: "Full-service digital marketing agency helping businesses grow their online presence and reach.",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
      rating: 4.8,
      location: "Cape Town, Western Cape",
      verified: true,
      phone: "+27 21 345 6789",
    },
  ];

  const categories = [
    "All Categories",
    "Fashion & Apparel",
    "Technology Services",
    "Food & Beverage",
    "Beauty & Wellness",
    "Marketing & Advertising",
    "Renewable Energy",
    "Construction",
    "Education",
    "Healthcare",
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
            Business <span className="text-primary">Directory</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connect with verified businesses and service providers across South Africa
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 mb-12"
        >
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search businesses, services, or locations..."
                className="pl-12 h-12 rounded-xl bg-input-background border-border"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Location"
                className="pl-12 h-12 rounded-xl bg-input-background border-border"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-4">
            {categories.slice(0, 6).map((category) => (
              <Badge
                key={category}
                variant="outline"
                className="px-4 py-2 rounded-xl cursor-pointer hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
              >
                {category}
              </Badge>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: "Total Businesses", value: "5,234", icon: Building2 },
            { label: "Verified", value: "4,891", icon: Star },
            { label: "Cities Covered", value: "52", icon: MapPin },
            { label: "Categories", value: "35", icon: Filter },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <div className="inline-flex w-12 h-12 rounded-xl gradient-emerald items-center justify-center mb-3">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-1">{stat.value}</h3>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-muted-foreground">
            Showing <span className="text-foreground font-semibold">{businesses.length}</span> businesses
          </p>
          <div className="flex items-center space-x-4">
            <Select>
              <SelectTrigger className="w-48 rounded-xl bg-input-background border-border">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="az">A to Z</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="rounded-xl border-border">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Businesses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {businesses.map((business, index) => (
            <motion.div
              key={business.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <BusinessCard {...business} />
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <Button size="lg" variant="outline" className="rounded-xl border-border">
            Load More Businesses
          </Button>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 glass rounded-3xl p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">List Your Business</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of businesses reaching customers on KASILAM
          </p>
          <Button size="lg" className="rounded-2xl gradient-gold glow-gold">
            Register Your Business
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
