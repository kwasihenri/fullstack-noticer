import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header>
        <nav className="navbar">
            <div className="nav-brand">
                <h2>Noticer</h2>
            </div>
            <div className="nav-links">
                <Link className="nav-link" to="/">Home</Link>
                <Link className="nav-link" to="/me">Profile</Link>
                <Link className="nav-link logout-link" to="/logout">Logout</Link>
            </div>
        </nav>
    </header>
  )
}

export default Header