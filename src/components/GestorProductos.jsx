import useProduct from "../hooks/useProduct";
import UseForm from "./UseForm";
import ProductoList from "./ProductoList";

const GestorProductos = () => {
  const {
    products,
    productToEdit,
    setProductToEdit,
    loading,
    formData,
    setFormData,
    handleInputChange,
    handleSubmit,
    handleDelete,
    handleEdit
  } = useProduct();

  return (
    <div className="container mx-auto maw-w-7xl">
      <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-10 tracking-tight">
        Gestión de Productos
      </h1>

      <UseForm
        formData={formData}
        setFormData={setFormData}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        productToEdit={productToEdit}
        setProductToEdit={setProductToEdit}
        loading={loading}
      />

      <ProductoList
        products={products}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        loading={loading}
      />
    </div>
  );
};

export default GestorProductos;
