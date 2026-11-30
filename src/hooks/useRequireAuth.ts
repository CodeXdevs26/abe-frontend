import { useRouter } from "next/navigation";
import { selectUser } from "@/redux/slices/auth/authSlice";
import { useAppSelector } from "@/redux/hooks/hooks";
import { getAccessToken } from "@/utils/authCookies";

// Returns a guard: call it before a protected action. When the visitor is not
// signed in it sends them to the sign-in page (and back afterwards) and
// returns false.
const useRequireAuth = () => {
  const router = useRouter();
  const user = useAppSelector(selectUser);

  return () => {
    if (user && getAccessToken()) return true;
    const target = `${window.location.pathname}${window.location.search}`;
    router.push(`/sign-in?redirect=${encodeURIComponent(target)}`);
    return false;
  };
};

export default useRequireAuth;
