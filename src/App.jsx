export default function App() {
  const products = [
    { name: 'Beer', stock: 120 },
    { name: 'Soft Drink', stock: 85 },
    { name: 'Whisky', stock: 40 },
    { name: 'Kitchen Supplies', stock: 22 },
  ]

  return (
    <div className="container">
      <h1>Restaurant Inventory Dashboard</h1>

      <div className="card-grid">
        <div className="card">
          <h2>Total Daily Sales</h2>
          <p>$1,240</p>
        </div>

        <div className="card">
          <h2>Current Stock Value</h2>
          <p>$8,920</p>
        </div>

        <div className="card">
          <h2>Low Stock Alerts</h2>
          <p>3 Items</p>
        </div>
      </div>

      <div className="inventory">
        <h2>Inventory</h2>

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Stock</th>
            </tr>
          </thead>

          <tbody>
            {products.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
