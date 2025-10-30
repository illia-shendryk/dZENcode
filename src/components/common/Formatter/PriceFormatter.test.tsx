import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import PriceFormatter from './PriceFormatter'

describe('PriceFormatter', () => {
  it('should render price formatter with UAH amount', () => {
    const { container } = render(<PriceFormatter amountUAH={1000} />)

    const usdPrice = container.querySelector('.price-formatter__usd')
    const uahPrice = container.querySelector('.price-formatter__uah')

    expect(usdPrice).toBeTruthy()
    expect(uahPrice).toBeTruthy()
  })

  it('should calculate USD from UAH with default rate', () => {
    const { container } = render(<PriceFormatter amountUAH={4175} />)

    const usdPrice = container.querySelector('.price-formatter__usd')
    expect(usdPrice?.textContent).toBe('100.00 $')
  })

  it('should calculate USD from UAH with custom rate', () => {
    const { container } = render(<PriceFormatter amountUAH={4000} rateUSD={40} />)

    const usdPrice = container.querySelector('.price-formatter__usd')
    expect(usdPrice?.textContent).toBe('100.00 $')
  })

  it('should format UAH amount with locale string', () => {
    const { container } = render(<PriceFormatter amountUAH={1000000} />)

    const uahPrice = container.querySelector('.price-formatter__uah')
    expect(uahPrice?.textContent).toContain('₴')
  })

  it('should handle zero amount', () => {
    const { container } = render(<PriceFormatter amountUAH={0} />)

    const usdPrice = container.querySelector('.price-formatter__usd')
    const uahPrice = container.querySelector('.price-formatter__uah')

    expect(usdPrice?.textContent).toBe('0.00 $')
    expect(uahPrice?.textContent).toBe('0 ₴')
  })

  it('should handle decimal amounts', () => {
    const { container } = render(<PriceFormatter amountUAH={1234.56} />)

    const usdPrice = container.querySelector('.price-formatter__usd')
    const uahPrice = container.querySelector('.price-formatter__uah')

    expect(usdPrice).toBeTruthy()
    expect(uahPrice).toBeTruthy()
  })

  it('should apply correct CSS classes', () => {
    const { container } = render(<PriceFormatter amountUAH={1000} />)

    const priceFormatter = container.querySelector('.price-formatter')
    const usdPrice = container.querySelector('.price-formatter__usd')
    const uahPrice = container.querySelector('.price-formatter__uah')

    expect(priceFormatter).toBeTruthy()
    expect(usdPrice).toBeTruthy()
    expect(uahPrice).toBeTruthy()
  })

  it('should round USD to 2 decimal places', () => {
    const { container } = render(<PriceFormatter amountUAH={4175.33} rateUSD={41.75} />)

    const usdPrice = container.querySelector('.price-formatter__usd')
    const usdText = usdPrice?.textContent || ''

    // Проверяем что после точки идут ровно 2 цифры
    const match = usdText.match(/(\d+\.\d{2}) \$/)
    expect(match).toBeTruthy()
  })
})
