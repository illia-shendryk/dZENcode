import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import DateFormatter from './DateFormatter'

// Мокируем i18n
vi.mock('@/i18n', () => ({
  default: {
    language: 'en',
  },
}))

// Мокируем mapLocale
vi.mock('@/types/Constants', () => ({
  mapLocale: (lang: string) => (lang === 'en' ? 'en-US' : 'uk-UA'),
}))

describe('DateFormatter', () => {
  it('should render date formatter', () => {
    const ticks = new Date('2024-10-30').getTime()
    render(<DateFormatter ticks={ticks} />)

    const container = screen.getByText((content, element) => {
      return element?.className === 'date-formatter__container'
    })

    expect(container).toBeTruthy()
  })

  it('should format date with correct ticks', () => {
    const ticks = new Date('2024-10-30').getTime()
    const { container } = render(<DateFormatter ticks={ticks} />)

    const shortFormat = container.querySelector('.date-formatter__short')
    const fullFormat = container.querySelector('.date-formatter__full')

    expect(shortFormat).toBeTruthy()
    expect(fullFormat).toBeTruthy()
  })

  it('should handle zero ticks', () => {
    const { container } = render(<DateFormatter ticks={0} />)

    const shortFormat = container.querySelector('.date-formatter__short')
    const fullFormat = container.querySelector('.date-formatter__full')

    expect(shortFormat).toBeTruthy()
    expect(fullFormat).toBeTruthy()
  })

  it('should apply correct CSS classes', () => {
    const ticks = Date.now()
    const { container } = render(<DateFormatter ticks={ticks} />)

    const dateFormatter = container.querySelector('.date-formatter')
    const dateFormatterContainer = container.querySelector('.date-formatter__container')
    const shortFormat = container.querySelector('.date-formatter__short')
    const fullFormat = container.querySelector('.date-formatter__full')

    expect(dateFormatter).toBeTruthy()
    expect(dateFormatterContainer).toBeTruthy()
    expect(shortFormat).toBeTruthy()
    expect(fullFormat).toBeTruthy()
  })
})
