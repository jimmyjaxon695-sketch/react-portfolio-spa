// App component - main component that holds all state and connects all components
// Connected to: Header, SearchBar, ProjectForm, ProjectList

import React, { useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import ProjectForm from './components/ProjectForm'
import ProjectList from './components/ProjectList'

// Initial sample projects
const initialProjects = [
  {
    id: 1,
    title: 'Portfolio Website',
    description: 'A personal portfolio to showcase my work.',
    tech: 'React, CSS',
    link: 'https://github.com'
  },
  {
    id: 2,
    title: 'Weather App',
    description: 'A weather forecasting app using an API.',
    tech: 'React, OpenWeather API',
    link: 'https://github.com'
  },
  {
    id: 3,
    title: 'Todo List',
    description: 'A simple todo list with local storage.',
    tech: 'React, localStorage',
    link: 'https://github.com'
  }
]

const App = () => {
  // State for all projects
  const [projects, setProjects] = useState(initialProjects)

  // State for search term
  const [searchTerm, setSearchTerm] = useState('')

  // Add a new project
  const addProject = (newProject) => {
    setProjects([...projects, newProject])
  }

  // Filter projects based on search term
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="app">
      <Header
        name="My Portfolio"
        tagline="Welcome to my project showcase"
      />
      <main className="main-content">
        <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
        <ProjectForm onAddProject={addProject} />
        <ProjectList projects={filteredProjects} />
      </main>
    </div>
  )
}

export default App