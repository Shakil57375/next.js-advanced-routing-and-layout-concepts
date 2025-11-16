// Redux slice for posts state with RTK Query integration
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Comment {
  id: number
  name: string
  email: string
  body: string
}

interface Post {
  userId: number
  id: number
  title: string
  body: string
  comments?: Comment[]
}

interface PostsState {
  items: Post[]
  selectedPost: Post | null
  loading: boolean
  error: string | null
}

const initialState: PostsState = {
  items: [],
  selectedPost: null,
  loading: false,
  error: null,
}

export const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setPosts: (state, action: PayloadAction<Post[]>) => {
      state.items = action.payload
      state.loading = false
    },
    setSelectedPost: (state, action: PayloadAction<Post | null>) => {
      state.selectedPost = action.payload
    },
    setPostsLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setPostsError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
})

export const { setPosts, setSelectedPost, setPostsLoading, setPostsError } = postsSlice.actions
export default postsSlice.reducer
