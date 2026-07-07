"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "next-themes"
import {
  Briefcase,
  Search,
  Bell,
  ClipboardList,
  Bookmark,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  User,
  LayoutDashboard,
  Upload,
  History,
  BarChart3,
  Users,
  AlertTriangle,
  FileText,
  Shield,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SidebarProps {
  variant: "customer" | "staff" | "admin"
}

const customerLinks = [
  { href: "/dashboard/customer", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/search", icon: Search, label: "Search Items" },
  { href: "/dashboard/customer/claims", icon: ClipboardList, label: "My Claims" },
  { href: "/dashboard/customer/saved", icon: Bookmark, label: "Saved Items" },
  { href: "/dashboard/customer/notifications", icon: Bell, label: "Notifications" },
]

const staffLinks = [
  { href: "/dashboard/staff", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/staff/upload", icon: Upload, label: "Upload Item" },
  { href: "/dashboard/staff/pending", icon: ClipboardList, label: "Pending Claims" },
  { href: "/dashboard/staff/history", icon: History, label: "Upload History" },
]

const adminLinks = [
  { href: "/dashboard/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/admin/users", icon: Users, label: "User Management" },
  { href: "/dashboard/admin/reports", icon: FileText, label: "Reports" },
  { href: "/dashboard/admin/alerts", icon: AlertTriangle, label: "Fraud Alerts" },
  { href: "/dashboard/admin/analytics", icon: BarChart3, label: "Analytics" },
]

export function DashboardSidebar({ variant }: SidebarProps) {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [collapsed, setCollapsed] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const links = variant === "admin" ? adminLinks : variant === "staff" ? staffLinks : customerLinks

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border flex flex-col z-40"
    >
      {/* Header */}
      <div className={cn("p-4 border-b border-sidebar-border flex items-center", collapsed ? "justify-center" : "justify-between")}>
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shrink-0">
            <Briefcase className="w-5 h-5 text-primary-foreground" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="text-lg font-bold text-sidebar-foreground whitespace-nowrap overflow-hidden"
              >
                LostBag<span className="text-primary">Finder</span>
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className={cn("shrink-0 text-sidebar-foreground", collapsed && "absolute -right-3 top-6 bg-sidebar border border-sidebar-border shadow-sm")}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {links.map((link) => {
          const isActive = pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-3 rounded-xl transition-all group",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50"
              )}
            >
              <link.icon className={cn("w-5 h-5 shrink-0", isActive && "text-primary")} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                    className="font-medium whitespace-nowrap overflow-hidden"
                  >
                    {link.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {isActive && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 bg-primary rounded-full" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border space-y-2">
        <Link
          href="/profile"
          className={cn(
            "flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-sidebar-foreground hover:bg-sidebar-accent/50"
          )}
        >
          <Settings className="w-5 h-5 shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="font-medium whitespace-nowrap overflow-hidden"
              >
                Settings
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        {mounted && (
          <Button
            variant="ghost"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className={cn(
              "w-full justify-start gap-3 px-3 py-3 h-auto text-sidebar-foreground hover:bg-sidebar-accent/50",
              collapsed && "justify-center px-0"
            )}
          >
            {theme === "dark" ? <Sun className="w-5 h-5 shrink-0" /> : <Moon className="w-5 h-5 shrink-0" />}
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  className="font-medium whitespace-nowrap overflow-hidden"
                >
                  {theme === "dark" ? "Light Mode" : "Dark Mode"}
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        )}

        <Link
          href="/login"
          className={cn(
            "flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-destructive hover:bg-destructive/10"
          )}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="font-medium whitespace-nowrap overflow-hidden"
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>
    </motion.aside>
  )
}
