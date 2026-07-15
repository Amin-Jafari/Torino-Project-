// hooks/queries/useBasket.js
import { useQuery } from "@tanstack/react-query";
import { getBasket } from "services/basket";
import { getCookie } from "@/utils/cookie";

export const useBasket = () => {
  const token = getCookie("accessToken");

  return useQuery({
    queryKey: ["basket"],
    queryFn: getBasket,
    enabled: !!token, 
    staleTime: 2 * 60 * 1000, 
    retry: false,
  });
};