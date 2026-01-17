import axios from "axios";

const API_URL = "http://localhost:8080/products"; // backend base

// 📌 Subir una imagen de producto
export const uploadProductImage = async (productId, file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await axios.post(`${API_URL}/${productId}/images`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

// 📌 Listar imágenes de un producto
export const getProductImages = async (productId) => {
  const response = await axios.get(`${API_URL}/${productId}/images`);
  return response.data;
};

// 📌 Eliminar una imagen
export const deleteProductImage = async (productId, imageId) => {
  const response = await axios.delete(`${API_URL}/${productId}/images/${imageId}`);
  return response.data;
};
