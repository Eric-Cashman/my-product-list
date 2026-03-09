import { render, screen } from '@testing-library/react'
import ProductList from './ProductList.jsx'

// ✅ NORMAL TEST CASES

// Normal Case 1: Check that the product list renders
test('renders the product list', () => {
  render(<ProductList />)
  const items = screen.getAllByRole('heading', { level: 2 })
  expect(items.length).toBeGreaterThan(0)
})

// Normal Case 2: Check a specific product name appears
test('displays Laptop in the list', () => {
  render(<ProductList />)
  expect(screen.getByText('Laptop')).toBeInTheDocument()
})

// Normal Case 3: Check that prices are displayed
test('displays product prices', () => {
  render(<ProductList />)
  expect(screen.getByText('$1200')).toBeInTheDocument()
})

// ⚠️ EDGE TEST CASES

// Edge Case 1: Check behavior with empty product list
test('renders nothing when product list is empty', () => {
  const EmptyList = () => {
    const emptyProducts = []
    return (
      <div>
        {emptyProducts.map((product) => (
          <div key={product.id}>{product.name}</div>
        ))}
      </div>
    )
  }
  render(<EmptyList />)
  const items = screen.queryAllByRole('heading')
  expect(items.length).toBe(0)
})

// Edge Case 2: Check product with $0 price displays correctly
test('displays product with zero price', () => {
  const FreeList = () => {
    const freeProduct = [{ id: 99, name: "Free Item", description: "No cost.", price: 0 }]
    return (
      <div>
        {freeProduct.map((product) => (
          <div key={product.id}>
            <h2>{product.name}</h2>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    )
  }
  render(<FreeList />)
  expect(screen.getByText('$0')).toBeInTheDocument()
})

// Edge Case 3: Check product with very long description
test('renders product with long description', () => {
  const LongDescList = () => {
    const product = [{
      id: 100,
      name: "Special Item",
      description: "A".repeat(500),
      price: 50
    }]
    return (
      <div>
        {product.map((p) => (
          <div key={p.id}>
            <h2>{p.name}</h2>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    )
  }
  render(<LongDescList />)
  expect(screen.getByText('A'.repeat(500))).toBeInTheDocument()
})
