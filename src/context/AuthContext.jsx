import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { supabase } from "../utils/supabase";

const AuthContext = createContext(null);

const ROLE = { super_admin: "Super Admin", admin: "Admin" };

async function findAdmin(user) {
  const { data, error } = await supabase.from("admins").select("user_id, name, role").eq("user_id", user.id).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return { id: data.user_id, full_name: data.name, role: ROLE[data.role] || data.role, email: user.email };
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;

    const apply = async (next) => {
      if (!next) {
        if (active) {
          setSession(null);
          setAdmin(null);
          setChecking(false);
        }
        return;
      }
      try {
        const found = await findAdmin(next.user);
        if (!active) return;
        if (!found) {
          setNotice("This account doesn't have admin access.");
          await supabase.auth.signOut();
          return;
        }
        setSession(next);
        setAdmin(found);
      } catch {
        if (active) setNotice("Couldn't check your admin access. Try again.");
      }
      if (active) setChecking(false);
    };

    supabase.auth.getSession().then(({ data }) => apply(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((event, next) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") setTimeout(() => apply(next), 0);
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email, password) => {
    setNotice("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      if (/invalid login/i.test(error.message)) throw new Error("Wrong email or password.");
      if (/not confirmed/i.test(error.message)) throw new Error("Confirm your email first, then sign in.");
      throw new Error(error.message);
    }
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  const renameAdmin = useCallback(async (name) => {
    const { error } = await supabase.from("admins").update({ name }).eq("user_id", admin.id);
    if (error) throw error;
    setAdmin((a) => ({ ...a, full_name: name }));
  }, [admin]);

  const value = useMemo(
    () => ({ session, admin, checking, notice, signIn, signOut, renameAdmin }),
    [session, admin, checking, notice, signIn, signOut, renameAdmin]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
