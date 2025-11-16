export async function simulateDatabaseFetch(delayMs: number = 1000) {
  await new Promise(resolve => setTimeout(resolve, delayMs))
  return {
    users: [
      { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
      { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User', status: 'Active' },
      { id: 3, name: 'Carol Davis', email: 'carol@example.com', role: 'Editor', status: 'Inactive' },
      { id: 4, name: 'David Wilson', email: 'david@example.com', role: 'User', status: 'Active' },
    ],
    timestamp: new Date().toISOString(),
  }
}

export async function simulateAPICall(endpoint: string, delayMs: number = 1500) {
  await new Promise(resolve => setTimeout(resolve, delayMs))
  return {
    endpoint,
    status: 200,
    data: { message: 'Success', timestamp: new Date().toISOString() },
    responseTime: delayMs,
  }
}

export function createSuspendableResource<T>(promise: Promise<T>) {
  let status: 'pending' | 'success' | 'error' = 'pending'
  let result: T | Error

  const suspender = promise
    .then(value => {
      status = 'success'
      result = value
    })
    .catch(error => {
      status = 'error'
      result = error
    })

  return {
    read() {
      if (status === 'pending') throw suspender
      if (status === 'error') throw result
      return result
    },
  }
}
