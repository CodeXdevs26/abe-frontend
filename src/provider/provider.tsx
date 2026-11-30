"use client";
import { persistor, store } from "@/app/store";
import { ReactNode, useEffect } from "react";
import { Provider } from "react-redux";
import { SessionProvider } from "next-auth/react";
import { logOut } from "@/redux/slices/auth/authSlice";
import { getAccessToken } from "@/utils/authCookies";

// The persisted auth state outlives the cookie; drop it when they disagree.
const AuthSync = () => {
  useEffect(() => {
    let unsubscribe: () => void = () => {};
    const check = () => {
      if (!persistor.getState().bootstrapped) return;
      unsubscribe();
      if (store.getState().auth.token && !getAccessToken()) {
        store.dispatch(logOut());
      }
    };
    unsubscribe = persistor.subscribe(check);
    check();
    return () => unsubscribe();
  }, []);
  return null;
};

const LayoutProvider = ({ children }: { children: ReactNode }) => {
  return (
    <Provider store={store}>
      <SessionProvider>
        <AuthSync />
        {children}
      </SessionProvider>
    </Provider>
  );
};

export default LayoutProvider;
