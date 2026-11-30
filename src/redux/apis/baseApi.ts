import { RootState } from "@/app/store";
import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { logOut, setUser } from "../slices/auth/authSlice";
import { tagTypesList } from "../tagtypes";
import { getAccessToken, getRefreshToken } from "@/utils/authCookies";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

const baseQuery = fetchBaseQuery({
  baseUrl,
  credentials: "include",
  prepareHeaders: (headers) => {
    const accessToken = getAccessToken();
    if (accessToken) {
      headers.set("authorization", `Bearer ${accessToken}`);
    }
    return headers;
  },
});

// Endpoints where a 401 is a normal answer, never a reason to refresh or log out.
const NO_REAUTH_URLS = [
  "/auth/login",
  "/auth/send-otp",
  "/auth/verify-otp",
  "/auth/user-sign-up",
  "/auth/reset-forgotten-password",
  "/auth/get-access-token",
];

let refreshing: Promise<string | null> | null = null;

const requestNewAccessToken = async (): Promise<string | null> => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;
  try {
    const res = await fetch(
      `${baseUrl}/auth/get-access-token/${encodeURIComponent(refreshToken)}`,
      { method: "GET", credentials: "include" }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data?.accessToken || null;
  } catch {
    return null;
  }
};

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const hadToken = !!getAccessToken();
  let result = await baseQuery(args, api, extraOptions);

  const url = typeof args === "string" ? args : args.url;
  const skipReauth = NO_REAUTH_URLS.some((path) => url.startsWith(path));

  if (result?.error?.status === 401 && hadToken && !skipReauth) {
    if (!refreshing) {
      refreshing = requestNewAccessToken().finally(() => {
        refreshing = null;
      });
    }
    const accessToken = await refreshing;

    if (accessToken) {
      const user = (api.getState() as RootState).auth.user;
      api.dispatch(setUser({ user, token: accessToken }));
      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logOut());
    }
  }
  return result;
};

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: tagTypesList,
  endpoints: () => ({}),
});
