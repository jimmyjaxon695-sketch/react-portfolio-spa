// ProjectCard component - displays a single project
// Connected to: ProjectList.jsx (receives project as prop)

import React from 'react'

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <p><strong>Tech:</strong> {project.tech}</p>
      <a href={project.link} target="_blank" rel="noreferrer">View Project</a>
    </div>
  )
}

export default ProjectCard