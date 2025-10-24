import axiosInstance from "@/services/axiosInstance";

export const getAllUsersApi = async () => {
  try {
    const { data } = await axiosInstance.get("users");
    return data;
  } catch (error) {
    console.error(error);
  } finally {
    console.log("Finished call getAllUsersApi request");
  }
};
