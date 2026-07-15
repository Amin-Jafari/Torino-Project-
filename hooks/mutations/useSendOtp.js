import { useMutation } from "@tanstack/react-query";

import { sendOtp } from "@/services/auth";

export const useSendOtp = () => {
  return useMutation({
    mutationFn: sendOtp,
  });
};