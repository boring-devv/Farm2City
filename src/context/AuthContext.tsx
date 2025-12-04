"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User as FirebaseUser } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

interface User {
  id: string;
  name?: string;
  role?: string;
  phone?: string;
}

interface AuthContextValue {
  user: User | null;
  token: string | null;
  login: (phone: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
      if (!firebaseUser) {
        setUser(null);
        setToken(null);
        return;
      }

      (async () => {
        try {
          const [idToken, profileSnap] = await Promise.all([
            firebaseUser.getIdToken(),
            getDoc(doc(db, "users", firebaseUser.uid)),
          ]);

          const profile = profileSnap.exists() ? (profileSnap.data() as any) : {};

          setUser({
            id: firebaseUser.uid,
            name: profile.name ?? firebaseUser.displayName ?? "",
            role: profile.role ?? "",
            phone: profile.phone ?? firebaseUser.phoneNumber ?? "",
          });
          setToken(idToken);
        } catch {
          setUser({
            id: firebaseUser.uid,
            name: firebaseUser.displayName ?? "",
            role: "",
            phone: firebaseUser.phoneNumber ?? "",
          });
        }
      })();
    });

    return () => unsubscribe();
  }, []);

  async function login(phone: string, password: string) {
    const normalizedPhone = phone.replace(/[^0-9]/g, "");
    const emailAlias = `${normalizedPhone || phone}@f2c.auth`;
    await signInWithEmailAndPassword(auth, emailAlias, password);
  }

  async function logout() {
    await signOut(auth);
    setUser(null);
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
