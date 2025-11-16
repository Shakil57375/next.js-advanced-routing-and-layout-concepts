export function createDemoPromise(delay: number, success: boolean = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) {
        resolve({ data: 'Success!', time: new Date().toISOString() })
      } else {
        reject(new Error('Demo error'))
      }
    }, delay)
  })
}

export function wrapPromise(promise: Promise<any>) {
  let status = 'pending'
  let result: any
  
  const suspender = promise
    .then((res) => {
      status = 'success'
      result = res
    })
    .catch((err) => {
      status = 'error'
      result = err
    })

  return {
    read() {
      if (status === 'pending') {
        throw suspender
      } else if (status === 'error') {
        throw result
      }
      return result
    },
  }
}
