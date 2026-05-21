import { createContext, useContext, useEffect, useState } from "react";
import {
  signInWithPopup,
  signOut as fbSignOut,
} from "firebase/auth";
import { firebaseAuth, googleProvider } from "../utils/firebase";
import { api } from "../utils/api";

const AuthContext = createContext();

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // `loading` is true while we check the cookie on mount — critical for
  // private route guards so the user is NOT redirected on reload.
  const [loading, setLoading] = useState(true);

  // Re-hydrate user on app load via /me endpoint (cookie-based)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get("/api/auth/me");
        if (!cancelled) setUser(data.user);
      } catch {
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const register = async ({ name, email, photoURL, password }) => {
    const { data } = await api.post("/api/auth/register", {
      name,
      email,
      photoURL,
      password,
    });
    setUser(data.user);
    return data.user;
  };

  const login = async ({ email, password }) => {
    const { data } = await api.post("/api/auth/login", { email, password });
    setUser(data.user);
    return data.user;
  };

  const loginWithGoogle = async () => {
    const result = await signInWithPopup(firebaseAuth, googleProvider);
    const fbUser = result.user;
    const { data } = await api.post("/api/auth/social", {
      name: fbUser.displayName,
      email: fbUser.email,
      photoURL: fbUser.photoURL,
    });
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    try {
      await api.post("/api/auth/logout");
    } catch {
      /* ignore */
    }
    try {
      await fbSignOut(firebaseAuth);
    } catch {
      /* ignore */
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, register, login, loginWithGoogle, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
