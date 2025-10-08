import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header>
        <nav>
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/me">Me</Link>
            <Link className="nav-link" to="/logout">Logout</Link>
        </nav>
    </header>
  )
}

export default Header