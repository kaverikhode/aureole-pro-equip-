import { Cog } from "lucide-react";
/** Replace with <Image> of a genuine company photograph when available. */
export default function Placeholder({ label }: { label: string }) {
  return (
    <div role="img" aria-label={`${label} (image placeholder)`} className="relative flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-navy to-royal p-3 text-center text-white">
      <div><Cog className="mx-auto mb-2 h-12 w-12 opacity-90" aria-hidden /><span className="text-xs font-semibold uppercase tracking-wider">{label}</span></div>
      <small className="absolute bottom-1.5 right-2.5 text-[10px] opacity-70">Image placeholder</small>
    </div>
  );
}
