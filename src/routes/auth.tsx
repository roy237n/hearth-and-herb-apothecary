import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { LockKeyhole } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Staff Login — GL Biochem Peptide" },
      { name: "description", content: "Staff sign-in for the GL Biochem Peptide admin dashboard." },
      { property: "og:title", content: "Staff Login — GL Biochem Peptide" },
      { property: "og:description", content: "Staff sign-in for the GL Biochem Peptide admin dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    nav({ to: "/admin" });
  }

  async function sendReset() {
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    setResetSent(true);
  }

  return (
    <main className="grid min-h-screen place-items-center bg-background px-4 py-10 font-sans text-foreground">
      <div className="w-full max-w-sm">
        <Link to="/" className="mb-6 block text-center font-display text-2xl font-bold tracking-tight">
          GL Biochem Peptide
          <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">Staff portal</span>
        </Link>

        {resetSent ? (
          <section className="w-full rounded-2xl border bg-card p-8 shadow-xl">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-accent/10">
              <LockKeyhole className="h-5 w-5 text-accent" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-bold">Check your email</h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              If an account exists for {email}, a password-reset link has been sent. The link expires after a short time.
            </p>
            <Button variant="outline" onClick={() => setResetSent(false)} className="mt-5 w-full">Back to sign in</Button>
          </section>
        ) : (
          <form onSubmit={submit} className="w-full space-y-4 rounded-2xl border bg-card p-6 shadow-xl sm:p-8">
            <div className="mb-2 flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10">
                <LockKeyhole className="h-5 w-5 text-accent" aria-hidden="true" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold">Staff sign in</h1>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Authorised administrators only.</p>
              </div>
            </div>

            <label htmlFor="staff-email" className="block text-sm font-medium">
              Email
              <Input
                id="staff-email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="mt-1.5 h-11 rounded-xl px-4"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label htmlFor="staff-password" className="block text-sm font-medium">
              Password
              <Input
                id="staff-password"
                type="password"
                required
                minLength={8}
                autoComplete="current-password"
                placeholder="Your password"
                className="mt-1.5 h-11 rounded-xl px-4"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <Button type="submit" disabled={busy} className="h-11 w-full rounded-full font-semibold">
              {busy ? "Please wait…" : "Sign in"}
            </Button>
            <Button
              type="button"
              variant="link"
              disabled={busy}
              onClick={() => { if (email) void sendReset(); else toast.error("Enter your email first"); }}
              className="w-full"
            >
              Forgot password?
            </Button>
            <p className="text-center text-xs leading-relaxed text-muted-foreground">Staff access only. New sign-ups are disabled.</p>
          </form>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <Link to="/" className="underline underline-offset-4 transition-colors hover:text-foreground">Back to store</Link>
          <Link to="/services-contact" className="underline underline-offset-4 transition-colors hover:text-foreground">Contact support</Link>
        </div>
      </div>
    </main>
  );
}
