import api from "@/utils/axios";

export const getUserProfile = async () => {
  const { data } = await api.get("/user/profile");
  return data;
};

export const updateUserProfile = async (userData) => {
  const { data } = await api.put("/user/profile", userData);
  return data;
};
