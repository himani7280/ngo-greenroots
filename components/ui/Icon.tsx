import {
  Activity, Anchor, Award, BadgeCheck, BarChart3, Binoculars, Building2, Camera, Cloud, Code, Cpu, Droplets, Eye,
  GraduationCap, HandHeart, HeartHandshake, Infinity as InfinityIcon, Landmark, Leaf, Lock, Mail, MapPin, Medal,
  Megaphone, Microscope, Mountain, PawPrint, Phone, Receipt, Recycle, Scale, Search, ShieldCheck, Shovel, Sparkles,
  Sprout, Star, Sun, TreePine, Trophy, Users, Utensils, Waves, Zap, Clock, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Activity, Anchor, Award, BadgeCheck, BarChart3, Binoculars, Building2, Camera, Cloud, Code, Cpu, Droplets, Eye,
  GraduationCap, HandHeart, HeartHandshake, Infinity: InfinityIcon, Landmark, Leaf, Lock, Mail, MapPin, Medal,
  Megaphone, Microscope, Mountain, PawPrint, Phone, Receipt, Recycle, Scale, Search, ShieldCheck, Shovel, Sparkles,
  Sprout, Star, Sun, TreePine, Trophy, Users, Utensils, Waves, Zap, Clock,
};

export function Icon({ name, className, strokeWidth = 1.6 }: { name: string; className?: string; strokeWidth?: number }) {
  const C = icons[name] ?? Leaf;
  return <C className={className} strokeWidth={strokeWidth} aria-hidden />;
}
