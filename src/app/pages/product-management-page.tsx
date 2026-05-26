import { useState } from "react";
import { motion } from "motion/react";
import { Plus, Search, Edit, Trash2, MoreVertical } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";

export function ProductManagementPage() {
  const [products] = useState([
    {
      id: "1",
      name: "African Print Dress - Ankara Style",
      price: 599,
      stock: 24,
      sold: 156,
      status: "Active",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
    },
    {
      id: "2",
      name: "Handcrafted Leather Wallet",
      price: 349,
      stock: 42,
      sold: 134,
      status: "Active",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
    },
    {
      id: "3",
      name: "Organic Rooibos Tea Set",
      price: 199,
      stock: 0,
      sold: 203,
      status: "Out of Stock",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
    },
    {
      id: "4",
      name: "Traditional Beaded Necklace",
      price: 279,
      stock: 18,
      sold: 89,
      status: "Draft",
      image: "https://placehold.co/600x400/eeeeee/999999?text=Placeholder",
    },
  ]);

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Products</h1>
            <p className="text-muted-foreground">Manage your product catalog</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="rounded-xl gradient-gold glow-gold">
                <Plus className="w-5 h-5 mr-2" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-2xl">Add New Product</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="space-y-2">
                  <Label>Product Name</Label>
                  <Input className="rounded-xl bg-input-background border-border" />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Price</Label>
                    <Input type="number" className="rounded-xl bg-input-background border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label>Stock Quantity</Label>
                    <Input type="number" className="rounded-xl bg-input-background border-border" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea className="rounded-xl bg-input-background border-border min-h-[100px]" />
                </div>
                <div className="space-y-2">
                  <Label>Product Images</Label>
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <p className="text-muted-foreground">Click to upload images</p>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <Button variant="outline" className="flex-1 rounded-xl border-border">
                    Save as Draft
                  </Button>
                  <Button className="flex-1 rounded-xl gradient-gold glow-gold">
                    Publish Product
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground mb-1">Total Products</p>
            <p className="text-3xl font-bold">89</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground mb-1">Active</p>
            <p className="text-3xl font-bold text-secondary">72</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground mb-1">Out of Stock</p>
            <p className="text-3xl font-bold text-destructive">12</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground mb-1">Drafts</p>
            <p className="text-3xl font-bold text-muted-foreground">5</p>
          </div>
        </div>

        {/* Filters */}
        <div className="glass rounded-2xl p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                className="pl-12 rounded-xl bg-input-background border-border"
              />
            </div>
            <Button variant="outline" className="rounded-xl border-border">
              All Status
            </Button>
            <Button variant="outline" className="rounded-xl border-border">
              Sort By
            </Button>
          </div>
        </div>

        {/* Products Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl overflow-hidden"
        >
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Product</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Sold</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id} className="border-border">
                  <TableCell>
                    <div className="flex items-center space-x-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <span className="font-semibold">{product.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold">R{product.price}</TableCell>
                  <TableCell>
                    <span
                      className={product.stock === 0 ? "text-destructive font-semibold" : ""}
                    >
                      {product.stock}
                    </span>
                  </TableCell>
                  <TableCell>{product.sold}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        product.status === "Active"
                          ? "default"
                          : product.status === "Out of Stock"
                          ? "destructive"
                          : "secondary"
                      }
                      className="rounded-lg"
                    >
                      {product.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button variant="ghost" size="icon" className="rounded-lg">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="rounded-lg text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="rounded-lg">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </motion.div>
      </div>
    </div>
  );
}
