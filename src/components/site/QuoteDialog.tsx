import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { LeadForm } from "./LeadForm";

interface QuoteDialogProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}

export function QuoteDialog({ open, onOpenChange }: QuoteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden">
        <div className="bg-solar-navy text-white p-6 bg-mesh">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-white">Get a Free Solar Quote</DialogTitle>
            <DialogDescription className="text-white/75">
              Tell us a little about your home or business and our Lahore team will respond within 2 hours.
            </DialogDescription>
          </DialogHeader>
        </div>
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          <LeadForm variant="full" ctaLabel="Send My Free Quote" />
        </div>
      </DialogContent>
    </Dialog>
  );
}