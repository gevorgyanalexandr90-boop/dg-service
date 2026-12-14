import {
  BatteryCharging,
  CircleDot,
  ClipboardCheck,
  Cog,
  Cpu,
  Disc3,
  Droplets,
  Eye,
  Gauge,
  Handshake,
  Layers,
  MessageSquareText,
  Ruler,
  ScanLine,
  Settings2,
  Snowflake,
  Thermometer,
  Timer,
  ArrowUpFromLine,
  Waves,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconName } from "@/content/services";
import type { IconKey } from "@/content/site";

const registry: Record<ServiceIconName | IconKey, LucideIcon> = {
  wrench: Wrench,
  scan: ScanLine,
  droplets: Droplets,
  disc: Disc3,
  waves: Waves,
  zap: Zap,
  cog: Cog,
  settings: Settings2,
  snowflake: Snowflake,
  circle: CircleDot,
  gauge: Gauge,
  clipboard: ClipboardCheck,
  eye: Eye,
  timer: Timer,
  ruler: Ruler,
  layers: Layers,
  message: MessageSquareText,
  handshake: Handshake,
  cpu: Cpu,
  lift: ArrowUpFromLine,
  battery: BatteryCharging,
  thermometer: Thermometer,
};

type IconProps = { name: ServiceIconName | IconKey; className?: string; strokeWidth?: number };

export function Icon({ name, className, strokeWidth = 1.5 }: IconProps) {
  const Component = registry[name];
  return <Component aria-hidden className={className} strokeWidth={strokeWidth} />;
}
