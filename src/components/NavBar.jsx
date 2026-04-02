import { NavLink } from 'react-router-dom'

export default function NavBar({ savedCount }) {
  return (
    <nav className="navbar">
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? 'active' : ''}
      >
        Home
      </NavLink>
      <NavLink 
        to="/saved" 
        className={({ isActive }) => isActive ? 'active' : ''}
      >
        Saved {savedCount > 0 && <span className="badge">{savedCount}</span>}
      </NavLink>
    </nav>
  )
}
