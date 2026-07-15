import { useRouter } from "next/router";
import toast from "react-hot-toast";
import { useUpdateUser } from "./useUpdateUser";
import { useCreateOrder } from "./useCreateOrder";
import { useQueryClient } from "@tanstack/react-query";

export const useCheckout = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate: updateProfile, isPending: isUpdatePending } = useUpdateUser();
  const { mutate: createOrder, isPending: isOrderPending } = useCreateOrder();

  const isPending = isUpdatePending || isOrderPending;

  const checkout = (formData) => {
    if (!formData) {
      toast.error("اطلاعات فرم کامل نیست.");
      return;
    }

    updateProfile(formData, {
      onSuccess: () => {
        createOrder(
          {
            nationalCode: formData.nationalCode,
            fullName:
              formData.fullName || `${formData.firstName} ${formData.lastName}`,
            gender: formData.gender,
            birthDate: formData.birthDate,
          },
          {
            onSuccess: (data) => {
              toast.success(data?.message && "ارسال به درگاه پرداخت...");

              setTimeout(() => {
                router.push("/payment?status=success");
              }, 2000);
              queryClient.invalidateQueries({ queryKey: ["user", "tours"] });
              queryClient.invalidateQueries({ queryKey: ["basket"] });
            },
            onError: (error) => {
              console.error("Order error:", error);
              toast.error(error.response?.data?.message || "خطا در ثبت سفارش");
            },
          },
        );
      },
      onError: (error) => {
        console.error("Update profile error:", error);
        toast.error(
          error.response?.data?.message || "خطا در به‌روزرسانی اطلاعات",
        );
      },
    });
  };

  return {
    checkout,
    isPending,
  };
};
