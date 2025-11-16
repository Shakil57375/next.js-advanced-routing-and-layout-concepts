/**
 * RSC (React Server Components) Examples
 * These demonstrate server-side computation patterns
 */

export async function fetchUserDataServer(userId: string) {
  // Simulated server-side data fetching
  // In real apps, this would be a database query
  return {
    id: userId,
    name: `User ${userId}`,
    email: `user${userId}@example.com`,
    created: new Date().toISOString(),
  }
}

export async function computeExpensiveOperation(data: any) {
  // Simulated expensive computation
  // RSCs are perfect for CPU-intensive operations
  return {
    result: Math.random() * 100,
    processed: true,
  }
}

export const revalidate = 60 // ISR revalidation time
