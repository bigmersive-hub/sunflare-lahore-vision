import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { Loader2, LogOut, Download, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import type { Tables } from "@/integrations/supabase/types";

type Lead = Tables<"leads">;

export default function Admin() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [authed, setAuthed] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [roleCheckError, setRoleCheckError] = useState<string | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setAuthed(!!session);
      if (session?.user) checkAdmin(session.user.id);
      else { setIsAdmin(false); setLoading(false); }
    });
    supabase.auth.getSession().then(({ data }) => {
      setAuthed(!!data.session);
      if (data.session?.user) checkAdmin(data.session.user.id);
      else setLoading(false);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const checkAdmin = async (userId: string, attempt = 0): Promise<void> => {
    setRoleCheckError(null);

    const { data, error } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .eq("role", "admin")
      .maybeSingle();

    if (error) {
      if (attempt < 4) {
        window.setTimeout(() => {
          void checkAdmin(userId, attempt + 1);
        }, 1200 * (attempt + 1));
        return;
      }

      setRoleCheckError("We couldn't verify admin access right now. Please try again.");
      setLoading(false);
      return;
    }

    const ok = !!data;
    setIsAdmin(ok);

    if (ok) {
      await fetchLeads();
      return;
    }

    setLoading(false);
  };

  const fetchLeads = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("leads").select("*").order("created_at", { ascending: false });
    if (error) toast({ title: "Couldn't load leads", description: error.message, variant: "destructive" });
    else setLeads(data ?? []);
    setLoading(false);
  };

  const updateStatus = async (id: string, status: Lead["status"]) => {
    const { error } = await supabase.from("leads").update({ status }).eq("id", id);
    if (error) toast({ title: "Update failed", description: error.message, variant: "destructive" });
    else { setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, status } : l))); toast({ title: "Status updated" }); }
  };

  const exportCsv = () => {
    const headers = ["Created", "Name", "Phone", "City", "Property", "Bill", "Source", "Status", "Message"];
    const rows = filtered.map((l) => [new Date(l.created_at).toISOString(), l.name, l.phone, l.city ?? "", l.property_type ?? "", l.monthly_bill ?? "", l.source_page ?? "", l.status, (l.message ?? "").replace(/\n/g, " ")]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `bigtech-leads-${Date.now()}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = leads.filter((l) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return [l.name, l.phone, l.city, l.property_type, l.message, l.source_page].some((v) => v?.toLowerCase().includes(q));
  });

  if (loading) return <CenterLoader />;
  if (!authed) return <Navigate to="/admin/login" replace />;
  if (roleCheckError) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="font-display text-3xl mb-2">Admin check unavailable</h1>
      <p className="text-solar-text-muted mb-6">{roleCheckError}</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button onClick={() => window.location.reload()}>Try again</Button>
        <Button variant="outline" onClick={() => supabase.auth.signOut()}><LogOut className="h-4 w-4 mr-2" /> Sign out</Button>
      </div>
    </div>
  );

  if (!isAdmin) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="font-display text-3xl mb-2">Not Authorized</h1>
      <p className="text-solar-text-muted mb-6">Your account doesn't have admin access.</p>
      <Button onClick={() => supabase.auth.signOut()}><LogOut className="h-4 w-4 mr-2" /> Sign out</Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-solar-gray">
      <header className="bg-solar-navy text-white">
        <div className="container-bts flex items-center justify-between h-16">
          <h1 className="font-display text-xl">Big Tech Solar — Leads</h1>
          <Button variant="outline" onClick={() => supabase.auth.signOut()} className="border-white/30 text-white bg-transparent hover:bg-white hover:text-solar-navy">
            <LogOut className="h-4 w-4 mr-2" /> Sign out
          </Button>
        </div>
      </header>
      <main className="container-bts py-8">
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-solar-text-muted" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, phone, city…" className="pl-9" />
          </div>
          <Button onClick={exportCsv} variant="outline"><Download className="h-4 w-4 mr-2" /> Export CSV</Button>
        </div>
        <div className="bg-white rounded-2xl shadow-card border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-solar-gray text-solar-text-muted text-left">
                <tr>
                  <th className="p-3">Date</th><th className="p-3">Name</th><th className="p-3">Phone</th>
                  <th className="p-3">City</th><th className="p-3">Property</th><th className="p-3">Bill</th>
                  <th className="p-3">Source</th><th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((l) => (
                  <tr key={l.id} className="border-t border-border hover:bg-solar-gray/40">
                    <td className="p-3 whitespace-nowrap">{new Date(l.created_at).toLocaleString()}</td>
                    <td className="p-3 font-semibold">{l.name}</td>
                    <td className="p-3"><a href={`tel:${l.phone}`} className="text-solar-orange">{l.phone}</a></td>
                    <td className="p-3">{l.city ?? "—"}</td>
                    <td className="p-3">{l.property_type ?? "—"}</td>
                    <td className="p-3">{l.monthly_bill ?? "—"}</td>
                    <td className="p-3 text-xs text-solar-text-muted">{l.source_page ?? "—"}</td>
                    <td className="p-3">
                      <Select value={l.status} onValueChange={(v) => updateStatus(l.id, v as Lead["status"])}>
                        <SelectTrigger className="h-8 w-32"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {["new","contacted","quoted","won","lost"].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={8} className="p-8 text-center text-solar-text-muted">No leads yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

function CenterLoader() {
  return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-solar-orange" /></div>;
}