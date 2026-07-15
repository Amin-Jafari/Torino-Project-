import { useEffect } from "react";
import { useRouter } from "next/router";

import { useUser } from "hooks/queries/useUser";
import { getCookie } from "@/utils/cookie";
import LoadingSpinner from "./LoadingSpinner";

function AuthGuard({ children }) {
  const router = useRouter();

  const { data, isLoading, isError } = useUser();

  const refreshToken = getCookie("refreshToken");

  useEffect(() => {
    if (!refreshToken) {
      router.replace("/");
      return;
    }

    if (!isLoading && isError) {
      router.replace("/");
    }
  }, [refreshToken, isLoading, isError, router]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (isError) {
    return null;
  }

  return children;
}

export default AuthGuard;