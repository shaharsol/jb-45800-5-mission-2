import { NavLink } from 'react-router-dom'
import './Menu.css'

export default function Menu() {
  return (
    <nav className='Menu'>
      <NavLink to='/home'>Home</NavLink>
      <NavLink to='/history'>History</NavLink>
      <NavLink to='/about'>About</NavLink>
    </nav>
  )
}