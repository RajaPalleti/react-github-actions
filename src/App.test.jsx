import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import '@testing-library/jest-dom/vitest'
import App from './App'

describe('App Component', () => {

  it('should render the App component', () => {
    render(<App />)

    expect(screen.getByRole('heading', {
      name: 'Code step by step'
    })).toBeInTheDocument()
  })

//   it('should display the second heading', () => {
//     render(<App />)

//     expect(
//       screen.getByText('React github actions added 2')
//     ).toBeInTheDocument()
//   })

})