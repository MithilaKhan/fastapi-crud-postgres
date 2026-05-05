import React from 'react';

const ProductTable = ({ 
  loading, 
  filteredProducts, 
  sortField, 
  sortDirection, 
  handleSort, 
  handleEdit, 
  handleDelete 
}) => {
  const currency = (n) =>
    typeof n === "number" ? n.toFixed(2) : Number(n || 0).toFixed(2);

  return (
    <div className="card list-card">
      <h2>Products</h2>
      {loading ? (
        <div className="loader">Loading...</div>
      ) : (
        <div className="scroll-x">
          <table className="product-table">
            <thead>
              <tr>
                <th 
                  className={`sortable ${sortField === 'id' ? `sort-${sortDirection}` : ''}`}
                  onClick={() => handleSort('id')}
                >
                  ID
                </th>
                <th 
                  className={`sortable ${sortField === 'name' ? `sort-${sortDirection}` : ''}`}
                  onClick={() => handleSort('name')}
                >
                  Name
                </th>
                <th>Description</th>
                <th 
                  className={`sortable ${sortField === 'price' ? `sort-${sortDirection}` : ''}`}
                  onClick={() => handleSort('price')}
                >
                  Price
                </th>
                <th 
                  className={`sortable ${sortField === 'quantity' ? `sort-${sortDirection}` : ''}`}
                  onClick={() => handleSort('quantity')}
                >
                  Quantity
                </th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td className="name-cell">{p.name}</td>
                  <td className="desc-cell" title={p.description}>{p.description}</td>
                  <td className="price-cell">${currency(p.price)}</td>
                  <td>
                    <span className="qty-badge">{p.quantity}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button className="btn btn-edit" onClick={() => handleEdit(p)}>
                        Edit
                      </button>
                      <button className="btn btn-delete" onClick={() => handleDelete(p.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={6} className="empty">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProductTable;
