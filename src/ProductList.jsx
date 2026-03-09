import products from './data'

const ProductList = () => {
  return (
    <div style={styles.container}>
      {products.map((product) => (
        <div key={product.id} style={styles.card}>
          <h2 style={styles.name}>{product.name}</h2>
          <p style={styles.description}>{product.description}</p>
          <p style={styles.price}>${product.price}</p>
        </div>
      ))}
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    padding: '20px',
    justifyContent: 'center'
  },
  card: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '20px',
    width: '250px',
    boxShadow: '2px 2px 8px rgba(0,0,0,0.1)'
  },
  name: {
    fontSize: '18px',
    marginBottom: '8px'
  },
  description: {
    fontSize: '14px',
    color: '#555',
    marginBottom: '8px'
  },
  price: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#2a9d8f'
  }
}

export default ProductList