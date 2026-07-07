"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  Filter,
  MapPin,
  Calendar,
  Eye,
  ChevronDown,
  Grid,
  List,
  SlidersHorizontal,
  X,
  Bus,
  Clock,
  ArrowUpDown,
} from "lucide-react"
import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const searchResults = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
    title: "Black Laptop Bag",
    description: "Dell branded laptop bag with multiple compartments, found near rear seats.",
    route: "Route 42 - Downtown Express",
    date: "May 8, 2026",
    time: "2:30 PM",
    status: "found",
    category: "bags",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1585916420730-d7f95e942d43?w=400&h=300&fit=crop",
    title: "Brown Leather Wallet",
    description: "Leather wallet with ID cards inside, found under seat 12.",
    route: "Metro Line 7 - Central Station",
    date: "May 7, 2026",
    time: "10:15 AM",
    status: "found",
    category: "accessories",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&h=300&fit=crop",
    title: "Blue Backpack",
    description: "Jansport backpack with books and a water bottle inside.",
    route: "Bus 15 - Airport Shuttle",
    date: "May 6, 2026",
    time: "4:45 PM",
    status: "claimed",
    category: "bags",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?w=400&h=300&fit=crop",
    title: "Umbrella - Red",
    description: "Red foldable umbrella with wooden handle.",
    route: "Route 88 - City Loop",
    date: "May 5, 2026",
    time: "8:00 AM",
    status: "returned",
    category: "accessories",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    title: "Smart Watch",
    description: "Apple Watch Series 8 with black sport band.",
    route: "Train - Blue Line",
    date: "May 4, 2026",
    time: "6:20 PM",
    status: "found",
    category: "electronics",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&h=300&fit=crop",
    title: "Headphones Case",
    description: "Sony WH-1000XM5 headphones in carrying case.",
    route: "Bus 23 - University Route",
    date: "May 3, 2026",
    time: "11:30 AM",
    status: "found",
    category: "electronics",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1434056886845-dbd39c3e8c06?w=400&h=300&fit=crop",
    title: "Reading Glasses",
    description: "Prescription glasses in black Ray-Ban case.",
    route: "Metro Line 3 - Eastbound",
    date: "May 2, 2026",
    time: "3:00 PM",
    status: "found",
    category: "accessories",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=300&fit=crop",
    title: "Running Shoes",
    description: "Nike Air Max size 10, in original box.",
    route: "Route 55 - Sports Complex",
    date: "May 1, 2026",
    time: "5:15 PM",
    status: "claimed",
    category: "clothing",
  },
]

const statusColors = {
  found: { bg: "bg-green-500/10", text: "text-green-600", label: "Found" },
  claimed: { bg: "bg-amber-500/10", text: "text-amber-600", label: "Claimed" },
  returned: { bg: "bg-blue-500/10", text: "text-blue-600", label: "Returned" },
}

const categories = ["All", "Bags", "Electronics", "Accessories", "Clothing", "Documents"]
const routes = ["All Routes", "Route 42", "Metro Line 7", "Bus 15", "Route 88", "Train - Blue Line"]

export default function SearchPage() {
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid")
  const [selectedItem, setSelectedItem] = React.useState<typeof searchResults[0] | null>(null)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedCategory, setSelectedCategory] = React.useState("All")
  const [selectedRoute, setSelectedRoute] = React.useState("All Routes")
  const [selectedStatuses, setSelectedStatuses] = React.useState<string[]>(["found", "claimed", "returned"])
  const [sortBy, setSortBy] = React.useState("date-desc")
  const [showFilters, setShowFilters] = React.useState(false)

  const filteredResults = searchResults.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || item.category.toLowerCase() === selectedCategory.toLowerCase()
    const matchesRoute = selectedRoute === "All Routes" || item.route.includes(selectedRoute)
    const matchesStatus = selectedStatuses.includes(item.status)
    return matchesSearch && matchesCategory && matchesRoute && matchesStatus
  })

  const toggleStatus = (status: string) => {
    setSelectedStatuses(prev => 
      prev.includes(status) 
        ? prev.filter(s => s !== status)
        : [...prev, status]
    )
  }

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-semibold mb-3">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Status */}
      <div>
        <h3 className="font-semibold mb-3">Status</h3>
        <div className="space-y-2">
          {Object.entries(statusColors).map(([status, style]) => (
            <label key={status} className="flex items-center gap-2 cursor-pointer">
              <Checkbox
                checked={selectedStatuses.includes(status)}
                onCheckedChange={() => toggleStatus(status)}
              />
              <Badge className={`${style.bg} ${style.text} border-0`}>{style.label}</Badge>
            </label>
          ))}
        </div>
      </div>

      {/* Routes */}
      <div>
        <h3 className="font-semibold mb-3">Route</h3>
        <Select value={selectedRoute} onValueChange={setSelectedRoute}>
          <SelectTrigger>
            <SelectValue placeholder="Select route" />
          </SelectTrigger>
          <SelectContent>
            {routes.map((route) => (
              <SelectItem key={route} value={route}>{route}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Date Range */}
      <div>
        <h3 className="font-semibold mb-3">Date Range</h3>
        <div className="space-y-2">
          <Input type="date" placeholder="From" />
          <Input type="date" placeholder="To" />
        </div>
      </div>

      <Button 
        variant="outline" 
        className="w-full"
        onClick={() => {
          setSelectedCategory("All")
          setSelectedRoute("All Routes")
          setSelectedStatuses(["found", "claimed", "returned"])
        }}
      >
        Clear Filters
      </Button>
    </div>
  )

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Search Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Search Lost Items</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Browse through items found by our transport staff or search for specific items
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-3xl mx-auto mb-8"
          >
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by item name, description..."
                  className="pl-12 h-12"
                />
              </div>
              <Button className="h-12 px-6 bg-primary hover:bg-primary/90 gap-2">
                <Search className="w-5 h-5" />
                Search
              </Button>
            </div>
          </motion.div>

          {/* Results Section */}
          <div className="flex gap-8">
            {/* Desktop Filter Sidebar */}
            <div className="hidden lg:block w-64 shrink-0">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-semibold text-lg">Filters</h2>
                    <SlidersHorizontal className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <FilterSidebar />
                </CardContent>
              </Card>
            </div>

            {/* Results */}
            <div className="flex-1">
              {/* Results Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">{filteredResults.length}</span> items found
                  </p>
                  
                  {/* Mobile Filter Button */}
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="sm" className="lg:hidden gap-2">
                        <Filter className="w-4 h-4" />
                        Filters
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left">
                      <SheetHeader>
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6">
                        <FilterSidebar />
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>

                <div className="flex items-center gap-3">
                  {/* Sort */}
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40">
                      <ArrowUpDown className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="date-desc">Newest First</SelectItem>
                      <SelectItem value="date-asc">Oldest First</SelectItem>
                      <SelectItem value="name-asc">Name A-Z</SelectItem>
                      <SelectItem value="name-desc">Name Z-A</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* View Toggle */}
                  <div className="flex border rounded-lg">
                    <Button
                      variant={viewMode === "grid" ? "default" : "ghost"}
                      size="icon"
                      className="rounded-r-none"
                      onClick={() => setViewMode("grid")}
                    >
                      <Grid className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "ghost"}
                      size="icon"
                      className="rounded-l-none"
                      onClick={() => setViewMode("list")}
                    >
                      <List className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Results Grid/List */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={viewMode}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={viewMode === "grid" 
                    ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6" 
                    : "space-y-4"
                  }
                >
                  {filteredResults.map((item, index) => {
                    const statusStyle = statusColors[item.status as keyof typeof statusColors]
                    
                    if (viewMode === "list") {
                      return (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Card className="hover:shadow-md transition-shadow">
                            <CardContent className="p-4">
                              <div className="flex gap-4">
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className="w-24 h-24 object-cover rounded-lg shrink-0"
                                />
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-start justify-between gap-2">
                                    <div>
                                      <h3 className="font-semibold text-lg">{item.title}</h3>
                                      <p className="text-sm text-muted-foreground line-clamp-1">{item.description}</p>
                                    </div>
                                    <Badge className={`${statusStyle.bg} ${statusStyle.text} border-0 shrink-0`}>
                                      {statusStyle.label}
                                    </Badge>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                      <MapPin className="w-4 h-4" />
                                      {item.route}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Calendar className="w-4 h-4" />
                                      {item.date}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Clock className="w-4 h-4" />
                                      {item.time}
                                    </span>
                                  </div>
                                </div>
                                <Dialog>
                                  <DialogTrigger asChild>
                                    <Button size="sm" className="gap-2 shrink-0 self-center">
                                      <Eye className="w-4 h-4" />
                                      View
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className="max-w-2xl">
                                    <DialogHeader>
                                      <DialogTitle>{item.title}</DialogTitle>
                                    </DialogHeader>
                                    <div className="grid md:grid-cols-2 gap-6">
                                      <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-64 object-cover rounded-lg"
                                      />
                                      <div className="space-y-4">
                                        <Badge className={`${statusStyle.bg} ${statusStyle.text} border-0`}>
                                          {statusStyle.label}
                                        </Badge>
                                        <p className="text-muted-foreground">{item.description}</p>
                                        <div className="space-y-2 text-sm">
                                          <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-primary" />
                                            <span>{item.route}</span>
                                          </div>
                                          <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-primary" />
                                            <span>{item.date} at {item.time}</span>
                                          </div>
                                        </div>
                                        {item.status === "found" && (
                                          <Button className="w-full bg-primary hover:bg-primary/90">
                                            Claim This Item
                                          </Button>
                                        )}
                                      </div>
                                    </div>
                                  </DialogContent>
                                </Dialog>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      )
                    }

                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card className="group overflow-hidden hover:shadow-lg transition-all">
                          <div className="relative h-48 overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <Badge className={`absolute top-3 right-3 ${statusStyle.bg} ${statusStyle.text} border-0`}>
                              {statusStyle.label}
                            </Badge>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90">
                                    <Eye className="w-4 h-4" />
                                    View Details
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle>{item.title}</DialogTitle>
                                  </DialogHeader>
                                  <div className="grid md:grid-cols-2 gap-6">
                                    <img
                                      src={item.image}
                                      alt={item.title}
                                      className="w-full h-64 object-cover rounded-lg"
                                    />
                                    <div className="space-y-4">
                                      <Badge className={`${statusStyle.bg} ${statusStyle.text} border-0`}>
                                        {statusStyle.label}
                                      </Badge>
                                      <p className="text-muted-foreground">{item.description}</p>
                                      <div className="space-y-2 text-sm">
                                        <div className="flex items-center gap-2">
                                          <MapPin className="w-4 h-4 text-primary" />
                                          <span>{item.route}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                          <Calendar className="w-4 h-4 text-primary" />
                                          <span>{item.date} at {item.time}</span>
                                        </div>
                                      </div>
                                      {item.status === "found" && (
                                        <Button className="w-full bg-primary hover:bg-primary/90">
                                          Claim This Item
                                        </Button>
                                      )}
                                    </div>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            </div>
                          </div>
                          <CardContent className="p-5">
                            <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                              {item.title}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                              {item.description}
                            </p>
                            <div className="space-y-2 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-primary" />
                                <span className="truncate">{item.route}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-primary" />
                                <span>{item.date}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )
                  })}
                </motion.div>
              </AnimatePresence>

              {filteredResults.length === 0 && (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">No items found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search or filters to find what you&apos;re looking for
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
