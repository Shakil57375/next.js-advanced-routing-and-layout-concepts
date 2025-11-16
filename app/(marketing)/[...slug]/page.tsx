// Catch-all route for dynamic marketing pages
interface Props {
  params: Promise<{ slug: string[] }>
}

export default async function DynamicMarketingPage({ params }: Props) {
  const { slug } = await params
  const pageTitle = slug[0]?.replace(/-/g, ' ').toUpperCase() || 'Page'

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold mb-4">{pageTitle}</h1>
      <p className="text-foreground/70 mb-6">
        This is a dynamically generated marketing page. Path: /{slug.join('/')}
      </p>
      <div className="bg-muted p-6 rounded-lg">
        <p className="font-mono text-sm">
          Dynamic route params: {JSON.stringify(slug)}
        </p>
      </div>
    </div>
  )
}
