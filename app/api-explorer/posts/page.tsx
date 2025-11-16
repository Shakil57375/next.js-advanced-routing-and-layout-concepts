export default function PostsEndpointPage() {
  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">Posts Endpoint</h1>
      <p className="text-foreground/70 mb-6">Fetch and manage blog posts</p>

      <EndpointInfo 
        method="GET"
        path="/posts"
        description="Get all posts"
        example='{ id: 1, title: "...", body: "...", userId: 1 }'
      />
    </div>
  )
}

function EndpointInfo({ method, path, description, example }: any) {
  return (
    <div className="bg-muted p-6 rounded-lg border border-border">
      <div className="font-bold mb-2">{method} {path}</div>
      <p className="text-sm text-foreground/70 mb-3">{description}</p>
      <pre className="text-xs bg-background p-3 rounded">
        <code className="font-mono">{example}</code>
      </pre>
    </div>
  )
}
