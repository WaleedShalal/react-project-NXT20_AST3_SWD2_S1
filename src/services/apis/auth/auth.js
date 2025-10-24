import axiosInstance from "@/services/axiosInstance";

export const loginApi = async (userData) => {
  try {
    const { data } = await axiosInstance.post("auth/login", userData);
    return data;
  } catch (error) {
    console.error(error);
  } finally {
    console.log("Finished call loginApi request");
  }
};
