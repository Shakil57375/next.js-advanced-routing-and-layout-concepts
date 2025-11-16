export default function DynamicRoutesPage() {
  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-4">Dynamic Routes</h1>
      <p className="text-foreground/70 mb-6">Learn how Next.js handles dynamic route segments</p>

      <div className="space-y-6">
        <ConceptBox title="What are Dynamic Routes?" content="Dynamic routes use square brackets [param] to create flexible URL patterns. For example, /posts/[id] matches /posts/1, /posts/2, /posts/any-value." />
        
        <ConceptBox title="Single Parameter" content="Use [id] to capture a single URL segment. Access it via params.id in the component. Example: /posts/[id] matches /posts/123" />
        
        <ConceptBox title="Multiple Parameters" content="Combine multiple segments: /[category]/[product] captures both parts. Useful for hierarchical data like /blog/nextjs-guide" />
        
        <ConceptBox title="Catch-All Routes" content="Use [...slug] to capture all remaining segments. Example: /docs/[...slug] matches /docs/getting-started/installation" />
        
        <ConceptBox title="Optional Catch-All" content="Use [[...slug]] to make catch-all routes optional. Matches both /docs and /docs/getting-started" />

        <div className="bg-indigo-50 dark:bg-indigo-950 p-6 rounded-lg border border-indigo-200 dark:border-indigo-800">
          <h3 className="font-bold mb-2">Pro Tip</h3>
          <p className="text-sm text-foreground/80">Try navigating to /dashboard/posts/1 to see dynamic routes in action. The [id] parameter is captured and used to fetch specific data.</p>
        </div>
      </div>
    </div>
  )
}

function ConceptBox({ title, content }: { title: string; content: string }) {
  return (
    <div className="bg-muted p-6 rounded-lg border border-border">
      <h3 className="font-bold mb-2">{title}</h3>
      <p className="text-sm text-foreground/70">{content}</p>
    </div>
  )
}
