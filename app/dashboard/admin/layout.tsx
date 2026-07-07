import { DashboardSidebar } from "@/components/dashboard/sidebar"

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar variant="admin" />
      <div className="ml-[280px] transition-all duration-300">
        {children}
      </div>
    </div>
  )
}
