import { useEffect, useState } from "react";

/** Returns the current route from the URL hash, e.g. "#/blog/hello" -> ["blog", "hello"]. */
const readRoute = (): string[] =>
  window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);

const useHashRoute = (): string[] => {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const onChange = () => {
      setRoute(readRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
};

export default useHashRoute;
