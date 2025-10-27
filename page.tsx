import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardStats } from "@/components/dashboard-stats"
import { FeatureGrid } from "@/components/feature-grid"
import { RecentActivity } from "@/components/recent-activity"
import { QuickActions } from "@/components/quick-actions"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">AI-Powered Career Dashboard</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Accelerate your career journey with personalized learning, practice, and placement opportunities
          </p>
        </div>

        <DashboardStats />

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <FeatureGrid />
          </div>
          <div className="space-y-6">
            <QuickActions />
            <RecentActivity />
          </div>
        </div>
      </main>
    </div>
  )
}
