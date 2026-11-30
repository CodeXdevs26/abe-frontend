import Cookies from "js-cookie";

export const ACCESS_TOKEN_COOKIE = "userAccessToken";
export const REFRESH_TOKEN_COOKIE = "userRefreshToken";

// Tokens must stay JS-readable (Authorization header), so they cannot be httpOnly.
const cookieOptions = () => ({
  path: "/",
  sameSite: "lax" as const,
  expires: 30,
  secure:
    typeof window !== "undefined" && window.location.protocol === "https:",
});

export const setAccessToken = (token: string) =>
  Cookies.set(ACCESS_TOKEN_COOKIE, token, cookieOptions());

export const setRefreshToken = (token: string) =>
  Cookies.set(REFRESH_TOKEN_COOKIE, token, cookieOptions());

export const getAccessToken = () => Cookies.get(ACCESS_TOKEN_COOKIE);
export const getRefreshToken = () => Cookies.get(REFRESH_TOKEN_COOKIE);

export const clearAuthCookies = () => {
  Cookies.remove(ACCESS_TOKEN_COOKIE, { path: "/" });
  Cookies.remove(REFRESH_TOKEN_COOKIE, { path: "/" });
};
