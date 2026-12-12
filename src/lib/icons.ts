import {
  Beaker,
  Clock,
  Gauge,
  HardDrive,
  Ruler,
  Scale,
  Square,
  Thermometer,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ConverterId } from "@/data/units";

/** One lucide icon per converter, used on cards, chips and page headers. */
export const CONVERTER_ICONS: Record<ConverterId, LucideIcon> = {
  length: Ruler,
  weight: Scale,
  temperature: Thermometer,
  "data-storage": HardDrive,
  speed: Gauge,
  area: Square,
  volume: Beaker,
  time: Clock,
  energy: Zap,
  pressure: Wind,
};
