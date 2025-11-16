export default function AdminSettingsPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-2">Settings</h1>
      <p className="text-foreground/70 mb-8">System configuration and preferences</p>

      <div className="max-w-2xl space-y-6">
        <SettingGroup title="General" />
        <SettingGroup title="Security" />
        <SettingGroup title="Notifications" />
        <SettingGroup title="API Keys" />
      </div>
    </div>
  )
}

function SettingGroup({ title }: { title: string }) {
  return (
    <div className="bg-muted p-6 rounded-lg border border-border">
      <h3 className="font-bold mb-4">{title}</h3>
      <div className="space-y-3">
        <SettingItem label="Setting 1" value="Enabled" />
        <SettingItem label="Setting 2" value="Disabled" />
        <SettingItem label="Setting 3" value="Custom" />
      </div>
    </div>
  )
}

function SettingItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span>{label}</span>
      <span className="text-foreground/50">{value}</span>
    </div>
  )
}
