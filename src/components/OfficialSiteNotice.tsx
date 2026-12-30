import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ExternalLink, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { storefrontQuery } from "@/lib/storefront";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function OfficialSiteNotice() {
  const [open, setOpen] = useState(false);
  const { data } = useQuery(storefrontQuery);
  const settings = data?.settings;
  const phone = settings?.public_contact_verified && settings.phone ? settings.phone : "+852 9441 6934";
  const email = settings?.public_contact_verified && settings.email ? settings.email : "jingyanglbiochempeptides@gmail.com";

  useEffect(() => {
    setOpen(true);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-md border-t-4 border-t-accent sm:max-w-md">
        <DialogHeader className="text-left">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-accent/10">
            <ShieldCheck className="h-6 w-6 text-accent" aria-hidden="true" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Website safety check</p>
          <DialogTitle className="pr-6 font-display text-2xl leading-snug">Official GL Biochem Peptide website</DialogTitle>
          <DialogDescription className="pt-2 leading-relaxed">
            Before you continue, confirm that you are using our official customer website address.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 rounded-md border bg-muted/50 px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Official website</p>
          <p className="mt-1 break-all font-display text-lg font-semibold text-foreground">www.glbiochempeptid.org</p>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          If another website uses our name, confirm with our team before sharing personal details or arranging payment.
          We cannot confirm that unrelated websites represent GL Biochem Peptide.
        </p>

        <div className="mt-4 space-y-2 text-sm">
          <a
            href={`https://wa.me/${phone.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-sm px-1 py-1.5 font-medium text-foreground transition-colors hover:text-accent"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>WhatsApp: {phone}</span>
            <ExternalLink className="ml-auto h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${email}`}
            className="flex items-center gap-2 rounded-sm px-1 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span className="break-all">{email}</span>
          </a>
        </div>

        <div className="mt-5 grid gap-2">
          <Button onClick={() => setOpen(false)} className="w-full">Continue to official website</Button>
          <Button asChild variant="ghost" className="w-full">
            <Link to="/services-contact" onClick={() => setOpen(false)}>Contact support</Link>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
