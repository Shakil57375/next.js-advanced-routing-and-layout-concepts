export default function ExamplesPage() {
  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">Code Examples</h1>
      <p className="text-foreground/70 mb-6">Real-world examples using the API</p>

      <CodeExample 
        title="Fetch All Posts"
        code={`async function getPosts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  return res.json();
}`}
      />
    </div>
  )
}

function CodeExample({ title, code }: { title: string; code: string }) {
  return (
    <div className="bg-muted p-6 rounded-lg border border-border mb-4">
      <h3 className="font-bold mb-3">{title}</h3>
      <pre className="text-xs bg-background p-3 rounded overflow-x-auto">
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  )
}
