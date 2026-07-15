import { useMutation } from "@tanstack/react-query";

import { checkOtp } from "@/services/auth";

export const useCheckOtp = () => {
  return useMutation({
    mutationFn: checkOtp,
  });
};