import React from 'react'
import {Link } from 'react-router-dom'

const Header = () => {
  return (
    <header>
      <div className="main">
        <p>Header</p>
      </div>
      <div className="links">
       <Link to='/'>Login</Link>
       <Link to='/profile'>Profile</Link>
        
      </div>
    </header>
  )
}

export default Header;