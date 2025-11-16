export default function NestedLayoutsPage() {
  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-4">Nested Layouts</h1>
      <p className="text-foreground/70 mb-6">Understand how layouts compose and share UI</p>

      <div className="space-y-6">
        <ConceptBox 
          title="Layout Composition" 
          content="Each folder can have a layout.tsx that wraps child routes. Layouts persist state during navigation and are more efficient than pages." 
        />
        
        <ConceptBox 
          title="Sidebar Navigation" 
          content="This dashboard uses a layout with a persistent sidebar. The sidebar stays open/closed state is managed by Redux across all child routes." 
        />
        
        <ConceptBox 
          title="Parallel Layouts" 
          content="Route groups allow multiple layouts at the same level. (marketing), (dashboard), (admin), (blog), and (api-explorer) each have independent layouts." 
        />
        
        <ConceptBox 
          title="Shared Components" 
          content="Layouts are perfect for shared navigation, headers, and footers. They render once and persist, preventing re-renders of child content." 
        />

        <div className="bg-indigo-50 dark:bg-indigo-950 p-6 rounded-lg border border-indigo-200 dark:border-indigo-800">
          <h3 className="font-bold mb-2">Layout Hierarchy</h3>
          <pre className="text-xs overflow-x-auto">
{`app/
├── layout.tsx (Root)
└── dashboard/
    ├── layout.tsx (Dashboard Layout)
    ├── page.tsx
    ├── posts/
    │   ├── page.tsx
    │   └── [id]/page.tsx
    └── users/
        ├── page.tsx
        └── [id]/page.tsx`}
          </pre>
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
