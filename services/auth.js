import api from "@/utils/axios";

export const sendOtp = async (mobile) => {
  const { data } = await api.post("/auth/send-otp", {
    mobile,
  });

  return data;
};

export const checkOtp = async (body) => {
  const { data } = await api.post("/auth/check-otp", body);

  return data;
};

export const refreshToken = async (refreshToken) => {
  const { data } = await api.post("/auth/refresh-token", {
    refreshToken,
  });

  return data;
};
