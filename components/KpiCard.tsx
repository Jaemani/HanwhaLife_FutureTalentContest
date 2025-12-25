import { Card } from "@/components/ui/card";

type KpiCardProps = {
  label: string;
  value: string;
  delta: string;
};

export function KpiCard({ label, value, delta }: KpiCardProps) {
  return (
    <Card className="relative overflow-hidden border border-white/80">
      <div className="absolute left-0 top-0 h-1 w-full bg-hanwha-orange" />
      <p className="text-xs uppercase tracking-[0.2em] text-slateink-500">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-slateink-900">{value}</p>
      <p className="mt-2 text-sm font-medium text-hanwha-orange">{delta}</p>
    </Card>
  );
}
