import api from "@/utils/axios";

export const addToBasket = async (tourId) => {
  const { data } = await api.put(`/basket/${tourId}`);
  return data;
};

export const getBasket = async () => {
  const { data } = await api.get("/basket");
  return data;
};

export const removeFromBasket = async (tourId) => {
  const { data } = await api.delete(`/basket/${tourId}`);
  return data;
};

export const createOrder = async (orderData) => {
  const { data } = await api.post("/order", orderData);
  return data;
};
