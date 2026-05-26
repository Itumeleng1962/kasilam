import { motion } from "motion/react";
import { DollarSign, ShoppingBag, Users, TrendingUp, Package, Bell } from "lucide-react";
import { StatCard } from "../components/stat-card";
import { Button } from "../components/ui/button";
import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function StoreDashboardPage() {
  const revenueData = [
    { month: "Jan", revenue: 12400, orders: 45 },
    { month: "Feb", revenue: 15800, orders: 52 },
    { month: "Mar", revenue: 18200, orders: 61 },
    { month: "Apr", revenue: 22100, orders: 74 },
    { month: "May", revenue: 26500, orders: 89 },
    { month: "Jun", revenue: 31200, orders: 102 },
  ];

  const recentOrders = [
    { id: "ORD-2024-001", customer: "Zanele M.", amount: 599, status: "Delivered" },
    { id: "ORD-2024-002", customer: "Thabo K.", amount: 1298, status: "In Transit" },
    { id: "ORD-2024-003", customer: "Lindiwe N.", amount: 449, status: "Processing" },
    { id: "ORD-2024-004", customer: "Sipho D.", amount: 899, status: "Pending" },
  ];

  const topProducts = [
    { name: "African Print Dress", sales: 156, revenue: 93444 },
    { name: "Handcrafted Wallet", sales: 134, revenue: 46766 },
    { name: "Rooibos Tea Set", sales: 203, revenue: 40397 },
  ];

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's what's happening with your store.</p>
          </div>
          <Button className="rounded-xl gradient-gold glow-gold">
            <Bell className="w-5 h-5 mr-2" />
            Notifications
            <span className="ml-2 px-2 py-0.5 bg-background/20 rounded-full text-xs">3</span>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={DollarSign}
            label="Total Revenue"
            value="R126,300"
            change="+24% from last month"
            changeType="positive"
          />
          <StatCard
            icon={ShoppingBag}
            label="Total Orders"
            value="423"
            change="+18% from last month"
            changeType="positive"
          />
          <StatCard
            icon={Users}
            label="Customers"
            value="1,234"
            change="+12% from last month"
            changeType="positive"
          />
          <StatCard
            icon={Package}
            label="Products"
            value="89"
            change="4 pending approval"
            changeType="neutral"
          />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-3xl p-6"
          >
            <h2 className="text-xl font-bold mb-6">Revenue Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass rounded-3xl p-6"
          >
            <h2 className="text-xl font-bold mb-6">Orders Growth</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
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
                <Bar dataKey="orders" fill="#2F8A57" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-3xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Recent Orders</h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 glass-light rounded-xl">
                  <div>
                    <p className="font-semibold">{order.id}</p>
                    <p className="text-sm text-muted-foreground">{order.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">R{order.amount}</p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        order.status === "Delivered"
                          ? "bg-secondary/20 text-secondary"
                          : order.status === "In Transit"
                          ? "bg-primary/20 text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-3xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Top Products</h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={product.name} className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl gradient-gold flex items-center justify-center shrink-0">
                    <span className="font-bold text-background">#{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.sales} sales</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">R{product.revenue.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-3 gap-6 mt-8"
        >
          <Button size="lg" variant="outline" className="rounded-xl border-border h-20 flex-col">
            <Package className="w-6 h-6 mb-2" />
            Add New Product
          </Button>
          <Button size="lg" variant="outline" className="rounded-xl border-border h-20 flex-col">
            <ShoppingBag className="w-6 h-6 mb-2" />
            Manage Orders
          </Button>
          <Button size="lg" variant="outline" className="rounded-xl border-border h-20 flex-col">
            <TrendingUp className="w-6 h-6 mb-2" />
            View Analytics
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
