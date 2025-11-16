// Redux store setup with persistence for localStorage
import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import uiReducer from './store/ui-slice'
import postReducer from './store/posts-slice'

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['ui', 'posts'],
}

const persistedUiReducer = persistReducer(persistConfig, uiReducer)

export const store = configureStore({
  reducer: {
    ui: persistedUiReducer,
    posts: postReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
