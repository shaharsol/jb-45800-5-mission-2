import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type SearchHistory from '../models/SearchHistory'

interface HistoryState {
  searches: SearchHistory[]
}

const initialState: HistoryState = {
  searches: [],
}

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    addSearch(state, action: PayloadAction<SearchHistory>) {
      state.searches.unshift(action.payload)
    },
  },
})

export const { addSearch } = historySlice.actions
export default historySlice.reducer