import { NavLink } from 'react-router-dom'
// import { NavLink } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <div className='Header'>
      <div className='logo'>
        WEATHER
      </div>

      <div>
        <NavLink to="/Home">main</NavLink> | <NavLink to="/history1">History</NavLink> | <NavLink to="/about">About</NavLink>
      </div>
      <div className='user-info'>
        Welcome you 
      </div>
    </div>
  )
}
