"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Upload,
  ClipboardList,
  CheckCircle2,
  Clock,
  TrendingUp,
  Package,
  AlertCircle,
  ArrowRight,
  MapPin,
  Calendar,
  Eye,
  QrCode,
  ImageIcon,
  Bus,
  X,
} from "lucide-react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const stats = [
  { label: "Items Uploaded", value: 47, icon: Package, color: "text-blue-500", bg: "bg-blue-500/10", change: "+5 today" },
  { label: "Pending Claims", value: 12, icon: ClipboardList, color: "text-amber-500", bg: "bg-amber-500/10", change: "3 new" },
  { label: "Items Returned", value: 35, icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10", change: "+2 today" },
  { label: "Avg. Return Time", value: "18h", icon: Clock, color: "text-primary", bg: "bg-primary/10", change: "-2h" },
]

const pendingClaims = [
  { id: 1, item: "Black Laptop Bag", claimant: "John Doe", date: "May 8, 2026", urgency: "high" },
  { id: 2, item: "Brown Wallet", claimant: "Sarah Smith", date: "May 7, 2026", urgency: "medium" },
  { id: 3, item: "Blue Backpack", claimant: "Mike Johnson", date: "May 6, 2026", urgency: "low" },
]

const recentUploads = [
  { id: 1, item: "Umbrella - Red", route: "Route 42", status: "available", date: "2 hours ago" },
  { id: 2, item: "Headphones Case", route: "Metro Line 7", status: "claimed", date: "5 hours ago" },
  { id: 3, item: "Water Bottle", route: "Bus 15", status: "available", date: "Yesterday" },
  { id: 4, item: "Sunglasses", route: "Route 88", status: "returned", date: "Yesterday" },
]

const urgencyColors = {
  high: { bg: "bg-red-500/10", text: "text-red-600" },
  medium: { bg: "bg-amber-500/10", text: "text-amber-600" },
  low: { bg: "bg-green-500/10", text: "text-green-600" },
}

const statusColors = {
  available: { bg: "bg-green-500/10", text: "text-green-600" },
  claimed: { bg: "bg-amber-500/10", text: "text-amber-600" },
  returned: { bg: "bg-blue-500/10", text: "text-blue-600" },
}

export default function StaffDashboard() {
  const [dragActive, setDragActive] = React.useState(false)
  const [uploadedImages, setUploadedImages] = React.useState<string[]>([])

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    // Simulate image upload
    setUploadedImages(["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=200&fit=crop"])
  }

  return (
    <>
      <DashboardHeader title="Staff Dashboard" userName="Staff Member" />
      
      <main className="p-6 space-y-6">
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
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <div className="flex items-center gap-1 text-sm text-green-600">
                      <TrendingUp className="w-4 h-4" />
                      {stat.change}
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-primary" />
                Upload Found Item
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Drag & Drop Area */}
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                  dragActive ? "border-primary bg-primary/5" : "border-border"
                }`}
              >
                {uploadedImages.length > 0 ? (
                  <div className="flex flex-wrap gap-3 justify-center">
                    {uploadedImages.map((img, i) => (
                      <div key={i} className="relative">
                        <img src={img} alt="Uploaded" className="w-20 h-20 object-cover rounded-lg" />
                        <button
                          onClick={() => setUploadedImages([])}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button 
                      onClick={() => {}}
                      className="w-20 h-20 border-2 border-dashed border-border rounded-lg flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                    >
                      <ImageIcon className="w-6 h-6" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ImageIcon className="w-8 h-8 text-primary" />
                    </div>
                    <p className="font-medium mb-1">Drag & drop images here</p>
                    <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
                    <Button variant="outline" size="sm">Browse Files</Button>
                  </>
                )}
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="busNumber">Bus/Train Number</Label>
                  <div className="relative">
                    <Bus className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input id="busNumber" placeholder="e.g., Bus 42" className="pl-9" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="route">Route</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select route" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="route-42">Route 42 - Downtown</SelectItem>
                      <SelectItem value="route-15">Route 15 - Airport</SelectItem>
                      <SelectItem value="metro-7">Metro Line 7</SelectItem>
                      <SelectItem value="route-88">Route 88 - City Loop</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="itemDescription">Item Description</Label>
                <Textarea id="itemDescription" placeholder="Describe the found item..." rows={3} />
              </div>

              <div className="flex gap-3">
                <Button className="flex-1 gap-2 bg-primary hover:bg-primary/90">
                  <Upload className="w-4 h-4" />
                  Upload Item
                </Button>
                <Button variant="outline" className="gap-2">
                  <QrCode className="w-4 h-4" />
                  Generate QR
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Pending Claims */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-primary" />
                Pending Claims
              </CardTitle>
              <Link href="/dashboard/staff/pending">
                <Button variant="ghost" size="sm" className="gap-1">
                  View All <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingClaims.map((claim) => {
                  const urgencyStyle = urgencyColors[claim.urgency as keyof typeof urgencyColors]
                  return (
                    <div
                      key={claim.id}
                      className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-2 h-2 rounded-full ${urgencyStyle.bg.replace('/10', '')}`} />
                        <div>
                          <p className="font-medium">{claim.item}</p>
                          <p className="text-sm text-muted-foreground">Claimed by {claim.claimant}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <Badge className={`${urgencyStyle.bg} ${urgencyStyle.text} capitalize border-0`}>
                            {claim.urgency}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">{claim.date}</p>
                        </div>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Uploads */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Recent Uploads
            </CardTitle>
            <Link href="/dashboard/staff/history">
              <Button variant="ghost" size="sm" className="gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Item</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Route</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Date</th>
                    <th className="text-right py-3 px-4 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUploads.map((upload) => {
                    const statusStyle = statusColors[upload.status as keyof typeof statusColors]
                    return (
                      <tr key={upload.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Package className="w-5 h-5 text-primary" />
                            </div>
                            <span className="font-medium">{upload.item}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            {upload.route}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={`${statusStyle.bg} ${statusStyle.text} capitalize border-0`}>
                            {upload.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground">{upload.date}</td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button size="sm" variant="ghost">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <QrCode className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
