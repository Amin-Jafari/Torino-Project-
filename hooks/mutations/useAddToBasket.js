import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { addToBasket } from "services/basket";

export const useAddToBasket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addToBasket,

    onSuccess: () => {
      toast.success("تور به سبد خرید اضافه شد.");

      queryClient.invalidateQueries({
        queryKey: ["basket"],
      });
    },

    onError: (error) => {
      console.log(error);

      if (error.response?.status === 401) {
        toast.error("ابتدا وارد حساب کاربری شوید.");
      } else {
        toast.error("خطا در افزودن تور.");
      }
    },
  });
};