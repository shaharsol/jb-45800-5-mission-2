import './Layout.css'
import Menu from '../menu/Menu'
import Router from '../routing/Router'

export default function Layout() {
  return (
    <div className='Layout'>
      <Menu />
      <main className='Layout-content'>
        <Router />
      </main>
    </div>
  )
}