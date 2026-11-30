import { useEffect, useState } from "react";

/**
 * False on the server and during hydration, true afterwards. Use it for
 * anything that only the browser knows (login state, cached requests) so the
 * first client render matches the HTML sent by the server.
 */
const useMounted = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
};

export default useMounted;
