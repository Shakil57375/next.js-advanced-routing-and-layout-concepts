export default function APIExplorerHome() {
  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">API Explorer</h1>
      <p className="text-foreground/70 mb-8">Comprehensive guide to JSONPlaceholder API</p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <Card title="Posts" description="Blog posts and articles" icon="📝" />
        <Card title="Users" description="User profiles and data" icon="👥" />
        <Card title="Comments" description="Post comments and discussions" icon="💬" />
      </div>

      <div className="bg-muted p-6 rounded-lg border border-border">
        <h3 className="font-bold mb-2">Getting Started</h3>
        <p className="text-sm text-foreground/70">Choose an endpoint to explore the API documentation and see live examples.</p>
      </div>
    </div>
  )
}

function Card({ title, description, icon }: any) {
  return (
    <div className="p-4 bg-muted rounded-lg border border-border text-center">
      <div className="text-3xl mb-2">{icon}</div>
      <h3 className="font-bold mb-1">{title}</h3>
      <p className="text-xs text-foreground/70">{description}</p>
    </div>
  )
}
