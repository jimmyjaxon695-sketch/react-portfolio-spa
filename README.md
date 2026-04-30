# React Portfolio SPA

A modern single-page application built with React to showcase projects.

## Features
- Landing page displaying a list of projects
- Add new projects dynamically using a form
- Search and filter projects in real time
- Responsive dark theme design

## Setup and Usage

1. Clone the repository:
   git clone git@github.com:jimmyjaxon695-sketch/react-portfolio-spa.git

2. Install dependencies:
   npm install

3. Start the development server:
   npm run dev

4. Run tests:
   npm test

## Component Hierarchy
- App (state management)
  - Header (displays title and tagline)
  - SearchBar (filters projects)
  - ProjectForm (adds new projects)
  - ProjectList (displays all projects)
    - ProjectCard (displays a single project)

## Technologies Used
- React
- Vite
- Jest
- React Testing Library

## Known Limitations
- Projects are not persisted after page refresh