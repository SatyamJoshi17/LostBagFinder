"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { MapPin, Calendar, Eye, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const recentItems = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
    title: "Black Laptop Bag",
    route: "Route 42 - Downtown Express",
    date: "2 hours ago",
    status: "found",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1585916420730-d7f95e942d43?w=400&h=300&fit=crop",
    title: "Brown Leather Wallet",
    route: "Metro Line 7 - Central Station",
    date: "5 hours ago",
    status: "found",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&h=300&fit=crop",
    title: "Blue Backpack",
    route: "Bus 15 - Airport Shuttle",
    date: "Yesterday",
    status: "claimed",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?w=400&h=300&fit=crop",
    title: "Umbrella - Red",
    route: "Route 88 - City Loop",
    date: "Yesterday",
    status: "returned",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    title: "Smart Watch",
    route: "Train - Blue Line",
    date: "2 days ago",
    status: "found",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400&h=300&fit=crop",
    title: "Headphones Case",
    route: "Bus 23 - University Route",
    date: "2 days ago",
    status: "claimed",
  },
]

const statusColors = {
  found: "bg-green-500/10 text-green-600 border-green-500/20",
  claimed: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  returned: "bg-blue-500/10 text-blue-600 border-blue-500/20",
}

export function RecentItemsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Recently Found Items
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              Browse through items found by our transport staff. Your lost item might be here!
            </p>
          </div>
          <Link href="/search" className="mt-4 md:mt-0">
            <Button variant="outline" className="gap-2">
              View All Items
              <ChevronRight className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Badge 
                  className={`absolute top-3 right-3 ${statusColors[item.status as keyof typeof statusColors]} capitalize`}
                >
                  {item.status}
                </Badge>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                  <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90">
                    <Eye className="w-4 h-4" />
                    View Details
                  </Button>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
