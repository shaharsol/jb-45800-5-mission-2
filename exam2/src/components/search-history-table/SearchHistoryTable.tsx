import './SearchHistoryTable.css'
import type SearchHistory from '../../models/SearchHistory'

interface SearchHistoryTableProps {
  searches: SearchHistory[]
}

export default function SearchHistoryTable(props: SearchHistoryTableProps) {
  const { searches } = props

  return (
    <div className='SearchHistoryTable'>
      <table>
        <thead>
          <tr>
            <th>Date & Time</th>
            <th>City</th>
            <th>Country</th>
          </tr>
        </thead>

        <tbody>
          {searches.map(search => (
            <tr key={search.id}>
              <td>{search.searchedAt}</td>
              <td>{search.city}</td>
              <td>{search.country}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}