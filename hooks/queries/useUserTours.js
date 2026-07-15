import { useQuery } from "@tanstack/react-query";

import api from "@/utils/axios";

import { getCookie } from "@/utils/cookie";

export const useUserTours = () => {
  const token = getCookie("accessToken");

  return useQuery({
    queryKey: ["user", "tours"],
    queryFn: async () => {
      const { data } = await api.get("/user/tours");
      return data;
    },
    enabled: !!token,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
};