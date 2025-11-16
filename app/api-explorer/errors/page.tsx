export default function ErrorsPage() {
  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">Error Handling</h1>
      <p className="text-foreground/70 mb-6">Common errors and how to handle them</p>

      <div className="space-y-4">
        <ErrorCard code="404" message="Not Found" description="The requested resource doesn't exist" />
        <ErrorCard code="500" message="Server Error" description="Server encountered an error" />
      </div>
    </div>
  )
}

function ErrorCard({ code, message, description }: any) {
  return (
    <div className="bg-muted p-4 rounded-lg border border-border">
      <div className="font-bold text-red-600 mb-1">{code} {message}</div>
      <p className="text-sm text-foreground/70">{description}</p>
    </div>
  )
}
