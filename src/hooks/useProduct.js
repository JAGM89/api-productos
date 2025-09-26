import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const useProduct = () => {
  const [products, setProducts] = useState([]);
  const [productToEdit, setProductToEdit] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    image: "https://placehold.co/600x400/004AAD/FFF?text=product+image"
  });

  const API_URL = "https://api.escuelajs.co/api/v1/products";

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setProducts(response.data);
    } catch (err) {
      errorAlert(
        "No se pudieron cargar los productos. Por favor, intente de nuevo más tarde."
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const successAlert = (mensaje) => {
    Swal.fire({
      title: mensaje,
      icon: "success"
    });
  };

  const errorAlert = (mensaje) => {
    Swal.fire({
      title: mensaje,
      icon: "error"
    });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (productToEdit) {
        await axios.put(`${API_URL}/${productToEdit.id}`, {
          title: formData.title,
          price: Number(formData.price),
          description: formData.description,
          images: [formData.image]
        });
        successAlert("Producto actualizado correctamente.");
      } else {
        await axios.post(API_URL, {
          title: formData.title,
          price: Number(formData.price),
          description: formData.description,
          images: [formData.image],
          categoryId: 1 // 👈 Necesario para la API (puedes hacerlo dinámico si quieres)
        });
        successAlert("Producto creado correctamente.");
      }

      setFormData({
        title: "",
        price: "",
        description: "",
        image: "https://placehold.co/600x400/004AAD/FFF?text=product+image"
      });
      setProductToEdit(null);
      fetchProducts();
    } catch (err) {
      errorAlert("Error al guardar el producto. Verifique los datos.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await Swal.fire({
        title: "¿Estás seguro?",
        text: "¡No hay vuelta atrás!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
      }).then(async (result) => {
        if (result.isConfirmed) {
          await axios.delete(`${API_URL}/${id}`);
          fetchProducts();
          successAlert("Producto eliminado correctamente.");
        }
      });
    } catch (err) {
      errorAlert("Error al eliminar el producto.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setProductToEdit(product);
    setFormData({
      title: product.title,
      price: product.price,
      description: product.description,
      image: product.images?.[0] || ""
    });
  };

  return {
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
  };
};

export default useProduct;
