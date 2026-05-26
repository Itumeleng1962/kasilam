import { motion } from "motion/react";
import { TrendingUp, Users, DollarSign, Target, FileText, BarChart3, Download, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function InvestorPage() {
  const growthData = [
    { month: "Jan", revenue: 850, businesses: 3200 },
    { month: "Feb", revenue: 1100, businesses: 3600 },
    { month: "Mar", revenue: 1450, businesses: 4100 },
    { month: "Apr", revenue: 1800, businesses: 4500 },
    { month: "May", revenue: 2200, businesses: 4800 },
    { month: "Jun", revenue: 2500, businesses: 5000 },
  ];

  const metrics = [
    { label: "Monthly Active Users", value: "25,000+", change: "+45%", icon: Users },
    { label: "Monthly Revenue", value: "R2.5M", change: "+178%", icon: DollarSign },
    { label: "Active Businesses", value: "5,000+", change: "+120%", icon: TrendingUp },
    { label: "Avg. Transaction Value", value: "R450", change: "+32%", icon: BarChart3 },
  ];

  const opportunities = [
    {
      title: "Marketplace Commission",
      description: "15% commission on all marketplace transactions",
      potential: "R375K/month",
    },
    {
      title: "Premium Subscriptions",
      description: "Business analytics and premium features",
      potential: "R150K/month",
    },
    {
      title: "Advertising Revenue",
      description: "Featured listings and promotional placements",
      potential: "R125K/month",
    },
    {
      title: "B2B Services",
      description: "Enterprise solutions and white-label offerings",
      potential: "R200K/month",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full glass-light mb-6">
            <Target className="w-4 h-4 text-primary mr-2" />
            <span className="text-sm">Investment Opportunity</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Invest in Africa's <span className="text-primary">Digital Future</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Join us in building the premier business ecosystem platform that's transforming 
            how African entrepreneurs connect, trade, and grow.
          </p>
          <Button size="lg" className="rounded-2xl gradient-gold glow-gold">
            <Download className="w-5 h-5 mr-2" />
            Download Pitch Deck
          </Button>
        </motion.div>

        {/* Key Metrics */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <metric.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-sm text-secondary font-semibold">{metric.change}</span>
                </div>
                <h3 className="text-3xl font-bold mb-1">{metric.value}</h3>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Growth Charts */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8">Growth Trajectory</h2>
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold mb-6">Revenue Growth (R thousands)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={growthData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D9A441" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#D9A441" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(79, 160, 106, 0.1)" />
                  <XAxis dataKey="month" stroke="#A0B3B0" />
                  <YAxis stroke="#A0B3B0" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0D2623",
                      border: "1px solid rgba(79, 160, 106, 0.2)",
                      borderRadius: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#D9A441"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold mb-6">Business Growth</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(79, 160, 106, 0.1)" />
                  <XAxis dataKey="month" stroke="#A0B3B0" />
                  <YAxis stroke="#A0B3B0" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0D2623",
                      border: "1px solid rgba(79, 160, 106, 0.2)",
                      borderRadius: "12px",
                    }}
                  />
                  <Bar dataKey="businesses" fill="#2F8A57" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        </section>

        {/* Revenue Opportunities */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8">Revenue Streams</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {opportunities.map((opp, index) => (
              <motion.div
                key={opp.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-8 hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold">{opp.title}</h3>
                  <span className="text-2xl font-bold text-primary">{opp.potential}</span>
                </div>
                <p className="text-muted-foreground">{opp.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 mt-6 border-2 border-primary/30"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2">Total Monthly Revenue Potential</h3>
                <p className="text-muted-foreground">Based on current growth trajectory</p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold text-primary">R850K</div>
                <div className="text-sm text-secondary">+178% YoY</div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Market Opportunity */}
        <section className="mb-20 bg-card/30 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Market Opportunity</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="glass rounded-2xl p-8 text-center">
                <div className="text-5xl font-bold text-primary mb-2">R45B</div>
                <p className="text-muted-foreground">SA E-commerce Market</p>
              </div>
              <div className="glass rounded-2xl p-8 text-center">
                <div className="text-5xl font-bold text-primary mb-2">2.8M</div>
                <p className="text-muted-foreground">SMEs in South Africa</p>
              </div>
              <div className="glass rounded-2xl p-8 text-center">
                <div className="text-5xl font-bold text-primary mb-2">65%</div>
                <p className="text-muted-foreground">Growth Rate Target</p>
              </div>
            </div>
          </div>
        </section>

        {/* Use of Funds */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8">Use of Funds</h2>
          <div className="glass rounded-2xl p-8">
            <div className="space-y-6">
              {[
                { category: "Technology & Platform Development", percentage: 40, amount: "R2.0M" },
                { category: "Marketing & User Acquisition", percentage: 30, amount: "R1.5M" },
                { category: "Operations & Team Expansion", percentage: 20, amount: "R1.0M" },
                { category: "Legal & Compliance", percentage: 10, amount: "R500K" },
              ].map((fund) => (
                <div key={fund.category}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">{fund.category}</span>
                    <span className="text-primary font-bold">{fund.amount}</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${fund.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full gradient-gold"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-12 text-center"
        >
          <h2 className="text-4xl font-bold mb-4">Ready to Partner With Us?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how you can be part of Africa's digital transformation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="rounded-2xl gradient-gold glow-gold">
              <FileText className="w-5 h-5 mr-2" />
              Schedule Meeting
            </Button>
            <Button size="lg" variant="outline" className="rounded-2xl border-border">
              <Download className="w-5 h-5 mr-2" />
              Download Materials
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
