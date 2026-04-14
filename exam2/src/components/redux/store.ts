import { configureStore } from '@reduxjs/toolkit'
import historyReducer from './history-slice'

const store = configureStore({
  reducer: {
    history: historyReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store