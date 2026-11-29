/**
 * Minimal History-API router (no external dependency).
 *
 * API mirrors the small subset of react-router that Turfx needs, so swapping to
 * react-router-dom later only means changing these imports:
 *   <RouterProvider>, <Link to>, <Redirect to>, useNavigate(), useLocation()
 *
 * Navigation state (e.g. the email passed to the OTP page) lives in `history.state`,
 * so it survives a page refresh without touching localStorage/sessionStorage.
 * Plain `#hash` links on the homepage are left to the browser and do not re-render the app.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const RouterContext = createContext(null);

const readLocation = () => {
  const h = window.history.state;
  return {
    pathname: window.location.pathname.replace(/\/+$/, '') || '/',
    search: window.location.search,
    state: h && h.usr !== undefined ? h.usr : null,
    key: h && h.key ? h.key : 'initial',
  };
};

const newKey = () => Math.random().toString(36).slice(2);

export function RouterProvider({ children }) {
  const [location, setLocation] = useState(readLocation);

  useEffect(() => {
    const onPop = () =>
      setLocation((prev) => {
        const next = readLocation();
        // hash-only changes (homepage anchors) keep the same pathname + key: ignore them
        return prev.pathname === next.pathname && prev.key === next.key ? prev : next;
      });
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to, { replace = false, state = null } = {}) => {
    window.history[replace ? 'replaceState' : 'pushState']({ usr: state, key: newKey() }, '', to);
    setLocation(readLocation());
    window.scrollTo(0, 0);
  }, []);

  /** Update the state of the current history entry without adding a new entry. */
  const replaceState = useCallback((state) => {
    window.history.replaceState({ usr: state, key: window.history.state?.key ?? newKey() }, '');
    setLocation(readLocation());
  }, []);

  const value = useMemo(() => ({ location, navigate, replaceState }), [location, navigate, replaceState]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

const useRouter = () => {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('Router hooks must be used inside <RouterProvider>.');
  return ctx;
};

export const useNavigate = () => useRouter().navigate;
export const useLocation = () => useRouter().location;
export const useReplaceState = () => useRouter().replaceState;

export function Link({ to, state, replace = false, onClick, children, ...rest }) {
  const navigate = useNavigate();
  const handleClick = (e) => {
    onClick?.(e);
    const modified = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
    if (e.defaultPrevented || e.button !== 0 || modified || rest.target === '_blank') return;
    e.preventDefault();
    navigate(to, { state, replace });
  };
  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

export function Redirect({ to, state = null }) {
  const navigate = useNavigate();
  useEffect(() => {
    navigate(to, { replace: true, state });
  }, [navigate, to, state]);
  return null;
}
