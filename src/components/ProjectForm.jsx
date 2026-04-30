// ProjectForm component - form to add new projects dynamically
// Connected to: App.jsx (receives onAddProject as prop)

import React, { useState } from 'react'

const ProjectForm = ({ onAddProject }) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tech, setTech] = useState('')
  const [link, setLink] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    // Don't submit if title is empty
    if (!title) return

    const newProject = {
      id: Date.now(),
      title,
      description,
      tech,
      link
    }

    onAddProject(newProject)

    // Clear the form after submission
    setTitle('')
    setDescription('')
    setTech('')
    setLink('')
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h2>Add New Project</h2>
      <input
        type="text"
        placeholder="Project Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="text"
        placeholder="Technologies Used"
        value={tech}
        onChange={(e) => setTech(e.target.value)}
      />
      <input
        type="text"
        placeholder="Project Link"
        value={link}
        onChange={(e) => setLink(e.target.value)}
      />
      <button type="submit">Add Project</button>
    </form>
  )
}

export default ProjectForm