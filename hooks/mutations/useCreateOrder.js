import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createOrder } from "services/basket";


export const useCreateOrder = () => {
  return useMutation({
    mutationFn: createOrder,

    onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ["user", "tours"] });
      queryClient.invalidateQueries({ queryKey: ["basket"] });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || "ثبت سفارش انجام نشد."
      );
    },
  });
};