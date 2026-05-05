import React from 'react';

const ProductModal = ({
  isModalOpen,
  setIsModalOpen,
  editId,
  form,
  handleChange,
  handleSubmit,
  resetForm,
  setMessage,
  setError,
  message,
  error,
  loading
}) => {
  if (!isModalOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content card form-card">
        <h2>{editId ? "Edit Product" : "Add Product"}</h2>
        <form onSubmit={handleSubmit} className="product-form modal-form">
          <input
            type="number"
            name="id"
            placeholder="ID"
            value={form.id}
            onChange={handleChange}
            required
            disabled={!!editId}
          />
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
            step="0.01"
          />
          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={form.quantity}
            onChange={handleChange}
            required
          />
          <div className="form-actions">
            <button className="btn" type="submit" disabled={loading}>
              {editId ? "Update" : "Add"}
            </button>
            <button
              className="btn btn-secondary"
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                resetForm();
                setMessage("");
                setError("");
              }}
            >
              Cancel
            </button>
          </div>
        </form>
        {message && <div className="success-msg">{message}</div>}
        {error && <div className="error-msg">{error}</div>}
      </div>
    </div>
  );
};

export default ProductModal;
