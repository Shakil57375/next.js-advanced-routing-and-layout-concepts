export default function AdminHome() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-2">Admin Overview</h1>
      <p className="text-foreground/70 mb-8">Analytics and system management</p>

      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total Users" value="1,234" change="+12%" />
        <StatCard label="Active Sessions" value="567" change="+8%" />
        <StatCard label="API Requests" value="45.2K" change="+23%" />
        <StatCard label="System Health" value="99.8%" change="+0.2%" />
      </div>
    </div>
  )
}

function StatCard({ label, value, change }: { label: string; value: string; change: string }) {
  return (
    <div className="bg-muted p-6 rounded-lg border border-border">
      <p className="text-sm text-foreground/60 mb-2">{label}</p>
      <div className="text-3xl font-bold mb-2">{value}</div>
      <p className="text-xs text-green-600">{change} from last week</p>
    </div>
  )
}
