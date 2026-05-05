import React from 'react';

const Topbar = ({ resetForm, setMessage, setError, setIsModalOpen, fetchProducts, loading }) => {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-badge">📦</span>
        <h1> Trac Manager</h1>
      </div>
      <div className="top-actions">
        <button 
          className="btn" 
          onClick={() => { 
            resetForm(); 
            setMessage(""); 
            setError(""); 
            setIsModalOpen(true); 
          }}
        >
          + Add Product
        </button>
        <button className="btn btn-light" onClick={fetchProducts} disabled={loading}>
          Refresh
        </button>
      </div>
    </header>
  );
};

export default Topbar;
