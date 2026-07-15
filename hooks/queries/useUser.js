import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { getCookie } from "@/utils/cookie";
import { getUserProfile } from "services/user";

export const useUser = () => {
  const [enabled, setEnabled] = useState(false);

useEffect(() => {
  setEnabled(!!getCookie("refreshToken"));
}, []);

  return useQuery({
    queryKey: ["user", "profile"],
    queryFn: getUserProfile,
    enabled,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
};