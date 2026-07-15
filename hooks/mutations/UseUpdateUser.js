import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateUserProfile } from "services/user";

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserProfile,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["user", "profile"] });
    },
    onError: (error) => {
      console.error("Error updating user", error);

      if (error.response?.status === 400) {
        toast.error("اطلاعات وارد شده نامعتبر است.");
      } else if (error.response?.status === 401) {
        toast.error(data.message);
      } else {
        toast.error("خطا در به‌روزرسانی اطلاعات. لطفا مجددا تلاش کنید.");
      }
    },
  });
};
