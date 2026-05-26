import { motion } from "motion/react";
import { Target, Eye, Heart, Users, TrendingUp, Globe, Shield, Zap } from "lucide-react";

export function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Community First",
      description: "We put our community at the heart of everything we do, fostering connections and growth.",
    },
    {
      icon: Shield,
      title: "Trust & Security",
      description: "Building a safe, transparent platform where businesses and customers can thrive.",
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description: "Continuously evolving to provide cutting-edge solutions for African entrepreneurs.",
    },
    {
      icon: Globe,
      title: "Inclusive Growth",
      description: "Creating opportunities for businesses of all sizes to succeed and scale.",
    },
  ];

  const milestones = [
    { year: "2024", title: "Platform Launch", description: "KASILAM officially launched with 500 businesses" },
    { year: "2025", title: "Major Growth", description: "Reached 5,000+ active businesses and R2.5M in monthly transactions" },
    { year: "2026", title: "National Expansion", description: "Expanded to all major South African cities" },
    { year: "Future", title: "Continental Vision", description: "Planning expansion across Africa" },
  ];

  const team = [
    {
      name: "Themba Nkosi",
      role: "Founder & CEO",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
    },
    {
      name: "Naledi Mokoena",
      role: "Chief Technology Officer",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
    },
    {
      name: "Sipho Dlamini",
      role: "Head of Business Development",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
    },
    {
      name: "Zanele Khumalo",
      role: "Chief Marketing Officer",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/5" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Building the Future of <span className="text-primary">African Business</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              KASILAM - Duma Business Network is more than a platform. We're a movement empowering 
              Kasi businesses through technology, community, and innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-10"
            >
              <div className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-background" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To democratize access to digital commerce and financial opportunities for African 
                entrepreneurs, creating a thriving ecosystem where businesses of all sizes can succeed, 
                grow, and contribute to economic transformation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-10"
            >
              <div className="w-16 h-16 rounded-2xl gradient-emerald flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To become Africa's leading business ecosystem platform, connecting millions of 
                entrepreneurs, investors, and customers, and driving sustainable economic growth 
                across the continent through innovation and community empowerment.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-8 text-center hover:shadow-xl transition-all"
              >
                <div className="inline-flex w-16 h-16 rounded-2xl bg-primary/10 items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-xl text-muted-foreground">
              Milestones in building Africa's premier business ecosystem
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 -translate-x-1/2 w-1 h-full bg-border hidden md:block" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row gap-8 items-center ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="flex-1" />
                  <div className="relative z-10 w-16 h-16 rounded-full gradient-gold flex items-center justify-center shrink-0">
                    <span className="text-lg font-bold text-background">{milestone.year}</span>
                  </div>
                  <div className="flex-1">
                    <div className="glass rounded-2xl p-6">
                      <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Meet Our Leadership</h2>
            <p className="text-xl text-muted-foreground">
              Experienced leaders driving innovation and growth
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl overflow-hidden group hover:shadow-xl transition-all"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-primary">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "5,000+", label: "Active Businesses" },
              { value: "25,000+", label: "Community Members" },
              { value: "R2.5M", label: "Monthly Transactions" },
              { value: "52", label: "Cities Covered" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className="text-5xl font-bold text-primary mb-2">{stat.value}</h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
