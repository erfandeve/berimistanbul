import { Baby, Building2, Flame, Heart, Landmark, MapPinned, Moon, Ship, Sparkles, Tag, type LucideIcon } from "lucide-react";

const map: Record<string, LucideIcon> = { Flame, Ship, Landmark, Building2, Baby, Heart, Moon, Sparkles, MapPinned };

export function CatIcon({ name, className }: { name: string; className?: string }) {
  const I = map[name] ?? Tag;
  return <I className={className} />;
}
