import { useCallback, useMemo } from "react";
import {
  useLocation,
  useNavigate,
  useParams as useRouterParams
} from "react-router-dom";

export function usePathname() {
  const location = useLocation();
  return location.pathname;
}

export function useSearchParams() {
  const location = useLocation();
  return useMemo(() => new URLSearchParams(location.search), [location.search]);
}

export function useParams() {
  return useRouterParams();
}

export function useRouter() {
  const navigate = useNavigate();
  const location = useLocation();
  const push = useCallback(
    (href: string) => {
      navigate(href);
    },
    [navigate]
  );
  const replace = useCallback(
    (href: string) => {
      navigate(href, { replace: true });
    },
    [navigate]
  );
  const back = useCallback(() => {
    navigate(-1);
  }, [navigate]);
  return {
    push,
    replace,
    back,
    pathname: location.pathname
  };
}

