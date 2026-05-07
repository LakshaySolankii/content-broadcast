"use client";

import { createContext, useContext, useState, useCallback, useSyncExternalStore } from "react";
import { storage } from "@/utils/storage";
import { mockApi } from "@/services/mock-api";
import { ROLES } from "@/utils/constants";

const AuthContext = createContext(null);

function getInitialAuth() {
  if (typeof window === "undefined") return { token: null, user: null };
  const token = storage.getToken();
  const user = storage.getUser();
  return token && user ? { token, user } : { token: null, user: null };
}

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(getInitialAuth);
  const [loading, setLoading] = useState(false);

  const { user, token } = authState;

  const login = useCallback(async (email, password) => {
    const result = await mockApi.login(email, password);
    storage.setToken(result.token);
    storage.setUser(result.user);
    setAuthState({ token: result.token, user: result.user });
    return result.user;
  }, []);

  const logout = useCallback(() => {
    storage.clear();
    setAuthState({ token: null, user: null });
  }, []);

  const isTeacher = user?.role === ROLES.TEACHER;
  const isPrincipal = user?.role === ROLES.PRINCIPAL;
  const isAuthenticated = !!token && !!user;

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, logout, isTeacher, isPrincipal, isAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
