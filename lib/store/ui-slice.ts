// Redux slice for UI state (theme, sidebar, etc)
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UIState {
  sidebarOpen: boolean
  theme: 'light' | 'dark'
  activeRoute: string
}

const initialState: UIState = {
  sidebarOpen: true,
  theme: 'light',
  activeRoute: '/dashboard',
}

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload
    },
    setActiveRoute: (state, action: PayloadAction<string>) => {
      state.activeRoute = action.payload
    },
  },
})

export const { toggleSidebar, setTheme, setActiveRoute } = uiSlice.actions
export default uiSlice.reducer
