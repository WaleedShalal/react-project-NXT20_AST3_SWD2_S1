import axiosInstance from "@/services/axiosInstance";

export const getAllCartsApi = async () => {
  try {
    const { data } = await axiosInstance.get("carts");
    return data;
  } catch (error) {
    console.error(error);
  } finally {
    console.log("Finished call getAllCartsApi request");
  }
};
