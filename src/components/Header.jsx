// Header component - displays the portfolio title and tagline
// Connected to: App.jsx (receives name and tagline as props)

import React from 'react'

const Header = ({ name, tagline }) => {
  return (
    <header className="header">
      <h1>{name}</h1>
      <p>{tagline}</p>
    </header>
  )
}

export default Header