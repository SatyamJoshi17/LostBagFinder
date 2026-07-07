"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Search,
  Briefcase,
  ClipboardList,
  Bell,
  Clock,
  ArrowRight,
  MapPin,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Timer,
} from "lucide-react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

const stats = [
  { label: "Active Searches", value: 3, icon: Search, color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "Items Claimed", value: 2, icon: Briefcase, color: "text-green-500", bg: "bg-green-500/10" },
  { label: "Pending Claims", value: 1, icon: ClipboardList, color: "text-amber-500", bg: "bg-amber-500/10" },
  { label: "Notifications", value: 5, icon: Bell, color: "text-primary", bg: "bg-primary/10" },
]

const recentSearches = [
  { query: "Black laptop bag", route: "Route 42", date: "Today", results: 3 },
  { query: "Brown wallet", route: "Metro Line 7", date: "Yesterday", results: 1 },
  { query: "Blue backpack", route: "Bus 15", date: "2 days ago", results: 5 },
]

const myClaims = [
  { id: 1, item: "Black Laptop Bag", status: "approved", date: "May 8, 2026", location: "Central Station" },
  { id: 2, item: "Brown Wallet", status: "pending", date: "May 7, 2026", location: "Route 42 Depot" },
  { id: 3, item: "Umbrella", status: "returned", date: "May 5, 2026", location: "Bus Terminal" },
]

const activityTimeline = [
  { time: "2 hours ago", action: "Claim approved", description: "Your claim for Black Laptop Bag was approved" },
  { time: "Yesterday", action: "New match found", description: "A potential match for Brown Wallet was found" },
  { time: "2 days ago", action: "Search created", description: "You searched for Blue Backpack on Bus 15" },
  { time: "3 days ago", action: "Item returned", description: "Successfully collected Umbrella from Bus Terminal" },
]

const statusColors = {
  approved: { bg: "bg-green-500/10", text: "text-green-600", icon: CheckCircle2 },
  pending: { bg: "bg-amber-500/10", text: "text-amber-600", icon: Timer },
  returned: { bg: "bg-blue-500/10", text: "text-blue-600", icon: Briefcase },
}

export default function CustomerDashboard() {
  return (
    <>
      <DashboardHeader title="Dashboard" />
      
      <main className="p-6 space-y-6">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground"
        >
          <h2 className="text-2xl font-bold mb-2">Welcome back, John!</h2>
          <p className="text-primary-foreground/80 mb-4">
            Start searching for your lost items or check the status of your claims.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/search">
              <Button variant="secondary" className="gap-2">
                <Search className="w-4 h-4" />
                Search Items
              </Button>
            </Link>
            <Link href="/dashboard/customer/claims">
              <Button variant="outline" className="gap-2 bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10">
                View My Claims
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Quick Search */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5 text-primary" />
              Quick Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Input placeholder="Enter bus/train number or route..." className="flex-1" />
              <Button className="gap-2 bg-primary hover:bg-primary/90">
                <Search className="w-4 h-4" />
                Search
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Searches */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Recent Searches
              </CardTitle>
              <Link href="/dashboard/customer/searches">
                <Button variant="ghost" size="sm" className="gap-1">
                  View All <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentSearches.map((search, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Search className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{search.query}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          {search.route}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary">{search.results} results</Badge>
                      <p className="text-xs text-muted-foreground mt-1">{search.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* My Claims */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-primary" />
                My Claims
              </CardTitle>
              <Link href="/dashboard/customer/claims">
                <Button variant="ghost" size="sm" className="gap-1">
                  View All <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {myClaims.map((claim) => {
                  const statusStyle = statusColors[claim.status as keyof typeof statusColors]
                  return (
                    <div
                      key={claim.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${statusStyle.bg} rounded-lg flex items-center justify-center`}>
                          <statusStyle.icon className={`w-5 h-5 ${statusStyle.text}`} />
                        </div>
                        <div>
                          <p className="font-medium">{claim.item}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            {claim.location}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={`${statusStyle.bg} ${statusStyle.text} capitalize border-0`}>
                          {claim.status}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">{claim.date}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Activity Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-border" />
              <div className="space-y-6">
                {activityTimeline.map((activity, index) => (
                  <div key={index} className="flex gap-4 relative">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 z-10">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium">{activity.action}</p>
                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{activity.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
