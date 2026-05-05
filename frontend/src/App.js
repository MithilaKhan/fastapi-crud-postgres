import React from "react";
import "./App.css";
import { useProducts } from "./hooks/useProducts";
import Topbar from "./components/Topbar";
import Toolbar from "./components/Toolbar";
import ProductTable from "./components/ProductTable";
import ProductModal from "./components/ProductModal";

function App() {
  const {
    products,
    filteredProducts,
    form,
    editId,
    message,
    error,
    loading,
    filter,
    sortField,
    sortDirection,
    isModalOpen,
    setFilter,
    setIsModalOpen,
    fetchProducts,
    handleSort,
    handleChange,
    resetForm,
    handleSubmit,
    handleEdit,
    handleDelete,
    setMessage,
    setError
  } = useProducts();

  return (
    <div className="app-bg">
      <Topbar 
        resetForm={resetForm}
        setMessage={setMessage}
        setError={setError}
        setIsModalOpen={setIsModalOpen}
        fetchProducts={fetchProducts}
        loading={loading}
      />

      <div className="container">
        <Toolbar 
          totalCount={products.length}
          filter={filter}
          setFilter={setFilter}
        />

        <div className="content-grid">
          <ProductTable 
            loading={loading}
            filteredProducts={filteredProducts}
            sortField={sortField}
            sortDirection={sortDirection}
            handleSort={handleSort}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
        </div>
      </div>

      <ProductModal 
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        editId={editId}
        form={form}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        resetForm={resetForm}
        setMessage={setMessage}
        setError={setError}
        message={message}
        error={error}
        loading={loading}
      />
    </div>
  );
}

export default App;
