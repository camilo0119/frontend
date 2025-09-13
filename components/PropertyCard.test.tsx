import { render, screen } from '@testing-library/react'
import { PropertyCard } from './PropertyCard'
import { Property } from '../app/types/property'

const mockProperty: Property = {
  id: 'test-id-123',
  idOwner: 'owner-001',
  name: 'Test Property',
  addressProperty: '123 Test Street, Test City',
  priceProperty: 500000000,
  image: 'https://picsum.photos/400/300?random=1'
}

describe('PropertyCard', () => {
  it('renders property information correctly', () => {
    render(<PropertyCard property={mockProperty} />)
    
    expect(screen.getByText('Test Property')).toBeInTheDocument()
    expect(screen.getByText('123 Test Street, Test City')).toBeInTheDocument()
    expect(screen.getByText('$500.0M')).toBeInTheDocument()
  })

  it('renders property image with correct alt text', () => {
    render(<PropertyCard property={mockProperty} />)
    
    const image = screen.getByAltText('Test Property')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', expect.stringContaining('picsum.photos'))
  })

  it('does not render a link (handled by parent component)', () => {
    render(<PropertyCard property={mockProperty} />)
    
    const links = screen.queryAllByRole('link')
    expect(links).toHaveLength(0)
  })

  it('formats currency correctly', () => {
    const expensiveProperty: Property = {
      ...mockProperty,
      priceProperty: 1200000000
    }
    
    render(<PropertyCard property={expensiveProperty} />)
    expect(screen.getByText('$1200.0M')).toBeInTheDocument()
  })

  it('handles small prices correctly', () => {
    const cheapProperty: Property = {
      ...mockProperty,
      priceProperty: 500000
    }
    
    render(<PropertyCard property={cheapProperty} />)
    expect(screen.getByText('$500K')).toBeInTheDocument()
  })
})
