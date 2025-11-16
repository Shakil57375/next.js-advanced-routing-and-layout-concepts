export default function AuthenticationPage() {
  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">Authentication</h1>
      <p className="text-foreground/70 mb-6">JSONPlaceholder doesn't require authentication</p>

      <div className="bg-muted p-6 rounded-lg border border-border">
        <p className="text-sm text-foreground/70">
          JSONPlaceholder is a free fake API for testing and prototyping. No authentication is required. Just make requests directly to the API endpoints.
        </p>
      </div>
    </div>
  )
}
