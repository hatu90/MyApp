import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import Service from "@/services/Service";
import type { Account, User } from "@/entities";

interface AuthContextType {
  user: User | null;
  account: Account | null;
  loading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [account, setAccount] = useState<Account | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      const currentUser = await Service.instance.auth.getCurrentUser();
      setUser(currentUser);
      if (currentUser) {
        const acc = await Service.instance.data.account.getById(currentUser.id);
        setAccount(acc);
      }
      setLoading(false);
    }

    fetchUser();
  }, []);

  const logout = async () => {
    setLoading(true);
    await Service.instance.auth.logout();
    setUser(null);
    setAccount(null);
    setLoading(false);
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout, account }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
