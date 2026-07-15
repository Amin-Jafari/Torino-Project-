import api from "@/utils/axios";

export const getTours = async () => {
  const { data } = await api.get("/tour");
  return data;
};

export const getToursById = async (id) => {
  const { data } = await api.get(`/tour/${id}`);
  return data;
};