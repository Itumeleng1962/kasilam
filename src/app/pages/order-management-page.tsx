import { useState } from "react";
import { motion } from "motion/react";
import { Search, Download, Filter, Eye } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

export function OrderManagementPage() {
  const orders = [
    {
      id: "ORD-2024-001",
      customer: "Zanele Mthembu",
      email: "zanele@example.com",
      items: 3,
      amount: 1497,
      status: "Delivered",
      date: "May 24, 2026",
    },
    {
      id: "ORD-2024-002",
      customer: "Thabo Khumalo",
      email: "thabo@example.com",
      items: 1,
      amount: 599,
      status: "In Transit",
      date: "May 25, 2026",
    },
    {
      id: "ORD-2024-003",
      customer: "Lindiwe Ndlovu",
      email: "lindiwe@example.com",
      items: 2,
      amount: 898,
      status: "Processing",
      date: "May 25, 2026",
    },
    {
      id: "ORD-2024-004",
      customer: "Sipho Dlamini",
      email: "sipho@example.com",
      items: 1,
      amount: 349,
      status: "Pending",
      date: "May 26, 2026",
    },
    {
      id: "ORD-2024-005",
      customer: "Precious Mokoena",
      email: "precious@example.com",
      items: 4,
      amount: 2196,
      status: "Delivered",
      date: "May 22, 2026",
    },
    {
      id: "ORD-2024-006",
      customer: "Mandla Nkosi",
      email: "mandla@example.com",
      items: 2,
      amount: 778,
      status: "Cancelled",
      date: "May 23, 2026",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "default";
      case "In Transit":
        return "secondary";
      case "Processing":
        return "outline";
      case "Pending":
        return "outline";
      case "Cancelled":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Orders</h1>
            <p className="text-muted-foreground">Manage and track all your orders</p>
          </div>
          <Button className="rounded-xl gradient-gold glow-gold">
            <Download className="w-5 h-5 mr-2" />
            Export Report
          </Button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
            <p className="text-3xl font-bold">423</p>
            <p className="text-sm text-secondary mt-1">+18% this month</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground mb-1">Pending</p>
            <p className="text-3xl font-bold text-muted-foreground">12</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground mb-1">In Transit</p>
            <p className="text-3xl font-bold text-primary">34</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground mb-1">Delivered</p>
            <p className="text-3xl font-bold text-secondary">377</p>
          </div>
        </div>

        {/* Filters */}
        <div className="glass rounded-2xl p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search orders, customers..."
                className="pl-12 rounded-xl bg-input-background border-border"
              />
            </div>
            <Select>
              <SelectTrigger className="w-full md:w-48 rounded-xl bg-input-background border-border">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="transit">In Transit</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-full md:w-48 rounded-xl bg-input-background border-border">
                <SelectValue placeholder="Date Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Orders Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl overflow-hidden"
        >
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id} className="border-border">
                  <TableCell className="font-semibold">{order.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-semibold">{order.customer}</p>
                      <p className="text-sm text-muted-foreground">{order.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>{order.items} items</TableCell>
                  <TableCell className="font-semibold text-primary">
                    R{order.amount}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(order.status)} className="rounded-lg">
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{order.date}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="rounded-lg">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          <div className="flex items-center justify-between p-6 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Showing 1-6 of 423 orders
            </p>
            <div className="flex space-x-2">
              <Button variant="outline" className="rounded-xl border-border">
                Previous
              </Button>
              <Button variant="outline" className="rounded-xl border-border bg-primary text-primary-foreground">
                1
              </Button>
              <Button variant="outline" className="rounded-xl border-border">
                2
              </Button>
              <Button variant="outline" className="rounded-xl border-border">
                3
              </Button>
              <Button variant="outline" className="rounded-xl border-border">
                Next
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
