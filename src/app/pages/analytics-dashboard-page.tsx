import { motion } from "motion/react";
import { TrendingUp, Users, ShoppingBag, Eye, DollarSign, ArrowUpRight } from "lucide-react";
import { StatCard } from "../components/stat-card";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export function AnalyticsDashboardPage() {
  const revenueData = [
    { date: "May 1", revenue: 2400, orders: 12 },
    { date: "May 5", revenue: 3200, orders: 16 },
    { date: "May 10", revenue: 2800, orders: 14 },
    { date: "May 15", revenue: 4100, orders: 21 },
    { date: "May 20", revenue: 3800, orders: 19 },
    { date: "May 25", revenue: 5200, orders: 26 },
  ];

  const categoryData = [
    { name: "Fashion", value: 45, color: "#D9A441" },
    { name: "Electronics", value: 25, color: "#2F8A57" },
    { name: "Beauty", value: 20, color: "#4FA06A" },
    { name: "Home", value: 10, color: "#B57B2C" },
  ];

  const trafficData = [
    { source: "Direct", visitors: 1240 },
    { source: "Social Media", visitors: 2180 },
    { source: "Search", visitors: 890 },
    { source: "Referral", visitors: 420 },
  ];

  const topProducts = [
    { name: "African Print Dress", revenue: 93444, sales: 156 },
    { name: "Leather Wallet", revenue: 46766, sales: 134 },
    { name: "Tea Set", revenue: 40397, sales: 203 },
    { name: "Beaded Necklace", revenue: 24831, sales: 89 },
  ];

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Analytics</h1>
          <p className="text-muted-foreground">Detailed insights into your business performance</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={DollarSign}
            label="Revenue (30 days)"
            value="R126,300"
            change="+24.5%"
            changeType="positive"
          />
          <StatCard
            icon={ShoppingBag}
            label="Orders"
            value="423"
            change="+18.2%"
            changeType="positive"
          />
          <StatCard
            icon={Users}
            label="Customers"
            value="1,234"
            change="+12.4%"
            changeType="positive"
          />
          <StatCard
            icon={Eye}
            label="Page Views"
            value="12.5K"
            change="+8.7%"
            changeType="positive"
          />
        </div>

        {/* Revenue & Orders Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Revenue & Orders Trend</h2>
            <div className="flex space-x-2">
              <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm">
                30 Days
              </button>
              <button className="px-4 py-2 rounded-xl text-sm hover:bg-muted">
                90 Days
              </button>
              <button className="px-4 py-2 rounded-xl text-sm hover:bg-muted">
                Year
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D9A441" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#D9A441" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2F8A57" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2F8A57" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(79, 160, 106, 0.1)" />
              <XAxis dataKey="date" stroke="#A0B3B0" />
              <YAxis yAxisId="left" stroke="#A0B3B0" />
              <YAxis yAxisId="right" orientation="right" stroke="#A0B3B0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0D2623",
                  border: "1px solid rgba(79, 160, 106, 0.2)",
                  borderRadius: "12px",
                }}
              />
              <Legend />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="revenue"
                stroke="#D9A441"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorRevenue)"
                name="Revenue (R)"
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="orders"
                stroke="#2F8A57"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorOrders)"
                name="Orders"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Sales by Category */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-3xl p-6"
          >
            <h2 className="text-2xl font-bold mb-6">Sales by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-4 mt-6">
              {categoryData.map((cat) => (
                <div key={cat.name} className="flex items-center space-x-2">
                  <div
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="text-sm">{cat.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Traffic Sources */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-3xl p-6"
          >
            <h2 className="text-2xl font-bold mb-6">Traffic Sources</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trafficData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(79, 160, 106, 0.1)" />
                <XAxis type="number" stroke="#A0B3B0" />
                <YAxis dataKey="source" type="category" stroke="#A0B3B0" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0D2623",
                    border: "1px solid rgba(79, 160, 106, 0.2)",
                    borderRadius: "12px",
                  }}
                />
                <Bar dataKey="visitors" fill="#D9A441" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Top Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl p-6"
        >
          <h2 className="text-2xl font-bold mb-6">Top Performing Products</h2>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div
                key={product.name}
                className="flex items-center justify-between p-4 glass-light rounded-2xl hover:shadow-lg transition-all"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center">
                    <span className="text-2xl font-bold text-background">#{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.sales} units sold</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">
                    R{product.revenue.toLocaleString()}
                  </p>
                  <div className="flex items-center justify-end space-x-1 text-secondary text-sm">
                    <ArrowUpRight className="w-4 h-4" />
                    <span>+15.2%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
