import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import App from '../App'

test('renders portfolio heading', () => {
  render(<App />)
  expect(screen.getByText(/my portfolio/i)).toBeInTheDocument()
})

test('renders initial projects', () => {
  render(<App />)
  expect(screen.getByText(/portfolio website/i)).toBeInTheDocument()
  expect(screen.getByText(/weather app/i)).toBeInTheDocument()
  expect(screen.getAllByText(/todo list/i)[0]).toBeInTheDocument()
})

test('filters projects by search term', () => {
  render(<App />)
  const searchInput = screen.getByPlaceholderText(/search projects/i)
  fireEvent.change(searchInput, { target: { value: 'weather' } })
  expect(screen.getByText(/weather app/i)).toBeInTheDocument()
  expect(screen.queryByText(/portfolio website/i)).not.toBeInTheDocument()
})

test('adds a new project', () => {
  render(<App />)
  fireEvent.change(screen.getByPlaceholderText(/project title/i), { target: { value: 'Chat App' } })
  fireEvent.change(screen.getByPlaceholderText(/description/i), { target: { value: 'A chat application' } })
  fireEvent.change(screen.getByPlaceholderText(/technologies used/i), { target: { value: 'React, Firebase' } })
  fireEvent.change(screen.getByPlaceholderText(/project link/i), { target: { value: 'https://github.com' } })
  fireEvent.click(screen.getByText(/add project/i))
  expect(screen.getAllByText(/chat app/i)[0]).toBeInTheDocument()
})

test('shows no projects found when search has no match', () => {
  render(<App />)
  const searchInput = screen.getByPlaceholderText(/search projects/i)
  fireEvent.change(searchInput, { target: { value: 'zzz' } })
  expect(screen.getByText(/no projects found/i)).toBeInTheDocument()
})