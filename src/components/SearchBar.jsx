// SearchBar component - filters projects by search term
// Connected to: App.jsx (receives searchTerm and onSearch as props)

import React from 'react'

const SearchBar = ({ searchTerm, onSearch }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search projects..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  )
}

export default SearchBar