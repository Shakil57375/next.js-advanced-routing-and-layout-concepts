export default function RateLimitsPage() {
  return (
    <div className="p-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-2">Rate Limits</h1>
      <p className="text-foreground/70 mb-6">API rate limiting information</p>

      <div className="bg-muted p-6 rounded-lg border border-border">
        <p className="text-sm text-foreground/70">
          JSONPlaceholder has no rate limits. You can make unlimited requests for testing and prototyping purposes.
        </p>
      </div>
    </div>
  )
}
