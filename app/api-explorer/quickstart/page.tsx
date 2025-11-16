export default function QuickStartPage() {
  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">Quick Start</h1>
      <p className="text-foreground/70 mb-6">Get up and running in 5 minutes</p>

      <div className="space-y-6">
        <CodeBlock 
          title="Fetch Posts"
          code="const response = await fetch('https://jsonplaceholder.typicode.com/posts');\nconst posts = await response.json();"
        />
        <CodeBlock 
          title="Fetch User"
          code="const response = await fetch('https://jsonplaceholder.typicode.com/users/1');\nconst user = await response.json();"
        />
      </div>
    </div>
  )
}

function CodeBlock({ title, code }: { title: string; code: string }) {
  return (
    <div className="bg-muted p-6 rounded-lg border border-border">
      <h3 className="font-bold mb-3">{title}</h3>
      <pre className="text-xs bg-background p-3 rounded overflow-x-auto">
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  )
}
