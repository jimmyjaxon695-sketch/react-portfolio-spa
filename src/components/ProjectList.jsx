// ProjectList component - renders a list of all projects
// Connected to: App.jsx (receives projects as prop), ProjectCard.jsx (renders one per project)

import React from 'react'
import ProjectCard from './ProjectCard'

const ProjectList = ({ projects }) => {
  return (
    <div className="project-list">
      {projects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))
      )}
    </div>
  )
}

export default ProjectList