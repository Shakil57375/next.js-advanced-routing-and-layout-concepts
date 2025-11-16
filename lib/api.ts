// API fetching utilities for JSONPlaceholder
const BASE_URL = 'https://jsonplaceholder.typicode.com'

export async function fetchPosts() {
  const response = await fetch(`${BASE_URL}/posts?_limit=10`)
  if (!response.ok) throw new Error('Failed to fetch posts')
  return response.json()
}

export async function fetchPostById(id: number) {
  const response = await fetch(`${BASE_URL}/posts/${id}`)
  if (!response.ok) throw new Error('Failed to fetch post')
  return response.json()
}

export async function fetchCommentsByPostId(postId: number) {
  const response = await fetch(`${BASE_URL}/posts/${postId}/comments`)
  if (!response.ok) throw new Error('Failed to fetch comments')
  return response.json()
}

export async function fetchUsers() {
  const response = await fetch(`${BASE_URL}/users`)
  if (!response.ok) throw new Error('Failed to fetch users')
  return response.json()
}

export async function fetchUserById(id: number) {
  const response = await fetch(`${BASE_URL}/users/${id}`)
  if (!response.ok) throw new Error('Failed to fetch user')
  return response.json()
}

export async function fetchPostsByUserId(userId: number) {
  const response = await fetch(`${BASE_URL}/posts?userId=${userId}`)
  if (!response.ok) throw new Error('Failed to fetch user posts')
  return response.json()
}
