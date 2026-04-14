import { useSelector } from 'react-redux'
import './History.css'
import type { RootState } from '../../redux/store'
import SearchHistoryTable from '../../search-history-table/SearchHistoryTable'

export default function History() {
  const searches = useSelector((state: RootState) => state.history.searches)

  return (
    <div className='History'>
      <h1>Search History</h1>

      {searches.length === 0 && <p>No searches yet.</p>}

      {searches.length > 0 && <SearchHistoryTable searches={searches} />}
    </div>
  )
}