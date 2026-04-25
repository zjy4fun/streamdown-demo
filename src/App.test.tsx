import '@testing-library/jest-dom/vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
  })

  it('renders the split markdown lab shell', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /streamdown malformed markdown lab/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /simulate stream/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/markdown input/i)).toBeInTheDocument()
    expect(screen.getByRole('region', { name: /rendered preview/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /adjacent emphasis/i })).toBeInTheDocument()
  })

  it('plays a simulated stream and re-enables the control when complete', async () => {
    render(<App />)

    const streamButton = screen.getByRole('button', { name: /simulate stream/i })

    fireEvent.click(streamButton)

    expect(screen.getByRole('button', { name: /^streaming/i })).toBeDisabled()

    await act(async () => {
      vi.runAllTimers()
    })

    expect(screen.getByRole('button', { name: /simulate stream/i })).toBeEnabled()
  })
})
