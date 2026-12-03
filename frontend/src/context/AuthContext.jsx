import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '../api/auth.js';
import { invalidateCache, tokenStore, userStore } from '../api/http.js';

const AuthContext = createContext(null);

// Storage can be unavailable (private mode, blocked storage). A failed read
// must not stop the app from rendering; treat it as a signed-out session.
function readCachedSession() {
  try {
    const token = tokenStore.get();
    // A cached profile without a token is stale. Ignoring it prevents the
    // login page and the guard from bouncing a signed-out user between routes.
    return { token, user: token ? userStore.get() : null };
  } catch {
    return { token: null, user: null };
  }
}

export function AuthProvider({ children }) {
  const [cachedSession] = useState(readCachedSession);
  const [user, setUser] = useState(cachedSession.user);
  const [token, setToken] = useState(cachedSession.token);
  // A cached profile is enough to paint the workspace immediately. Only wait
  // when there is a token but no profile to render; the guarded content can
  // then show a skeleton while /auth/me revalidates in the background.
  const [loading, setLoading] = useState(
    Boolean(cachedSession.token) && !cachedSession.user
  );

  const signOut = useCallback(() => {
    tokenStore.clear();
    userStore.clear();
    invalidateCache();
    setToken(null);
    setUser(null);
    setLoading(false);
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      setToken(null);
      setUser(null);
      setLoading(false);
    };

    window.addEventListener('swiftbus:unauthorized', handleUnauthorized);
    return () =>
      window.removeEventListener('swiftbus:unauthorized', handleUnauthorized);
  }, []);

  useEffect(() => {
    let active = true;

    if (!token) {
      setLoading(false);
      return undefined;
    }

    authApi
      .me()
      .then(({ user: currentUser }) => {
        if (!active) return;
        setUser(currentUser);
        userStore.set(currentUser);
      })
      .catch((error) => {
        if (!active) return;

        // Only a rejected token ends the session. A network/server error keeps
        // the cached profile, so an offline reload does not sign the user out.
        if (error?.status === 401) {
          signOut();
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token, signOut]);

  const completeSignIn = useCallback(
    ({ token: nextToken, user: nextUser }, remember = true) => {
      tokenStore.set(nextToken, remember);
      userStore.set(nextUser);
      setToken(nextToken);
      setUser(nextUser);
      setLoading(false);
      return nextUser;
    },
    []
  );

  const updateUser = useCallback((nextUser) => {
    userStore.set(nextUser);
    setUser(nextUser);
  }, []);

  const login = useCallback(
    (credentials, remember = true) =>
      authApi
        .login({ ...credentials, remember })
        .then((payload) => completeSignIn(payload, remember)),
    [completeSignIn]
  );

  const register = useCallback(
    (details) => authApi.register(details).then(completeSignIn),
    [completeSignIn]
  );

  const value = useMemo(
    () => ({ user, token, loading, login, register, signOut, updateUser }),
    [user, token, loading, login, register, signOut, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }
  return context;
}
