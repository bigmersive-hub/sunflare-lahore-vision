import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function AdminLogin() {
  const { toast } = useToast();
  const nav = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setAuthed(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setAuthed(!!s));
    return () => sub.subscription.unsubscribe();
  }, []);

  if (authed) return <Navigate to="/admin" replace />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) { toast({ title: "Sign-in failed", description: error.message, variant: "destructive" }); return; }
      nav("/admin");
    } else {
      const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/admin` } });
      setBusy(false);
      if (error) { toast({ title: "Sign-up failed", description: error.message, variant: "destructive" }); return; }
      toast({ title: "Account created", description: "Check your email to confirm, then ask the developer to grant admin access." });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-solar-navy p-6 bg-mesh">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-elegant p-8">
        <Link to="/" className="text-sm text-solar-text-muted hover:text-solar-orange">← Back to site</Link>
        <h1 className="font-display text-3xl mt-2 mb-1">Admin {mode === "signin" ? "Sign In" : "Sign Up"}</h1>
        <p className="text-solar-text-muted mb-6">Big Tech Solar — Leads dashboard</p>
        <form onSubmit={submit} className="space-y-4">
          <div><Label>Email</Label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          <div><Label>Password</Label><Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} /></div>
          <Button type="submit" disabled={busy} className="w-full h-11 bg-solar-orange hover:bg-solar-orange/90 text-white rounded-full">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : (mode === "signin" ? "Sign In" : "Create Account")}
          </Button>
        </form>
        <button onClick={() => setMode((m) => m === "signin" ? "signup" : "signin")} className="mt-4 text-sm text-solar-orange hover:underline">
          {mode === "signin" ? "Need an account? Sign up" : "Already have one? Sign in"}
        </button>
      </div>
    </div>
  );
}