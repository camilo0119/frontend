import { render, screen } from '@testing-library/react'
import PropertyDetailPage from './page'

global.fetch = vi.fn()

vi.mock('next/navigation', () => ({
  useParams: () => ({ id: 'test-id-123' })
}))

const mockProperty = {
  id: 'test-id-123',
  idOwner: 'owner-001',
  name: 'Test Property Detail',
  addressProperty: '456 Detail Street, Detail City',
  priceProperty: 750000000,
  image: 'https://picsum.photos/400/300?random=2'
}

describe('PropertyDetailPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders property details correctly', async () => {
    ;(global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockProperty
    })

    render(await PropertyDetailPage({ params: { id: 'test-id-123' } }))
    
    expect(screen.getByText('Test Property Detail')).toBeInTheDocument()
    expect(screen.getByText('456 Detail Street, Detail City')).toBeInTheDocument()
    expect(screen.getByText('$ 750.000.000')).toBeInTheDocument()
    expect(screen.getByText('owner-001')).toBeInTheDocument()
    expect(screen.getByText('Volver a propiedades')).toBeInTheDocument()
    expect(screen.getByText('Contactar')).toBeInTheDocument()
    expect(screen.getByText('Guardar')).toBeInTheDocument()
  })

  it('renders property image with correct alt text', async () => {
    ;(global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockProperty
    })

    render(await PropertyDetailPage({ params: { id: 'test-id-123' } }))
    
    const image = screen.getByAltText('Test Property Detail')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', expect.stringContaining('picsum.photos'))
  })

  it('handles fetch error gracefully', async () => {
    ;(global.fetch as any).mockResolvedValueOnce({
      ok: false,
      status: 404
    })

    await expect(
      PropertyDetailPage({ params: { id: 'non-existent-id' } })
    ).rejects.toThrow('Not found')
  })

  it('formats currency in standard format', async () => {
    const expensiveProperty = {
      ...mockProperty,
      priceProperty: 1500000000
    }

    ;(global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => expensiveProperty
    })

    render(await PropertyDetailPage({ params: { id: 'test-id-123' } }))
    
    expect(screen.getByText('$ 1.500.000.000')).toBeInTheDocument()
  })
})
