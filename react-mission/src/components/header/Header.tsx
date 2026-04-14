import './Header.css'
import { NavLink } from 'react-router-dom'

export default function Header() {
    return (
        <div className="Header">
            <h1 id='title'>Weather App</h1>
            <div id='menu'>
                <NavLink to="/">Home</NavLink>
                | <NavLink to="/history">History</NavLink>
                | <NavLink to="/about">About</NavLink>
            </div>
        </div>
    )
}