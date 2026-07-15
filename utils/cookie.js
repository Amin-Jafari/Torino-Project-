
export const setCookie = (name, value, days = 7) => {
    console.log("Setting Cookie:", name, value);
  if (typeof window === "undefined" || typeof document === "undefined") return;

  try {
    let expires = "";
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
      expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
  } catch (error) {
    console.error("Error setting cookie:", error);
  }
};

export const getCookie = (name) => {
  if (typeof document === "undefined") return null;

  const cookies = document.cookie.split(";");

  for (const cookie of cookies) {
    const [key, ...value] = cookie.trim().split("=");

    if (key === name) {
      return value.join("=");
    }
  }

  return null;
};

export const removeCookie = (name) => {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  try {
    document.cookie = `${name}=; Max-Age=0; path=/`;
  } catch (error) {
    console.error("Error removing cookie:", error);
  }
};

export const setUser = (user) => {
  setCookie("user", JSON.stringify(user), 30);
};

export const getUser = () => {
  if (typeof window === "undefined" || typeof document === "undefined") return null;

  try {
    const user = getCookie("user");
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error("Error parsing user cookie:", error);
    return null;
  }
};

export const removeUser = () => {
  removeCookie("user");
};

export const isAuthenticated = () => {
  return !!getCookie("refreshToken");
};