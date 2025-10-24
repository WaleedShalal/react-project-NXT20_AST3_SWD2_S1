import axiosInstance from "@/services/axiosInstance";

export const getAllProductsApi = async () => {
  try {
    const { data } = await axiosInstance.get("products");
    return data;
  } catch (error) {
    console.error(error);
  } finally {
    console.log("Finished call getAllProductsApi request");
  }
};

export const addProductApi = async (productData) => {
  try {
    const { data } = await axiosInstance.post("products", productData);
    return data;
  } catch (error) {
    console.error(error);
  } finally {
    console.log("Finished call addProductApi request");
  }
};

export const getProductApi = async (id) => {
  try {
    const { data } = await axiosInstance.get(`products/${id}`);
    return data;
  } catch (error) {
    console.error(error);
  } finally {
    console.log("Finished call getProductApi request");
  }
};
