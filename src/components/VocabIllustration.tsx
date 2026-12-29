import React from "react";
import {
  BookOpen,
  Globe,
  Flag,
  Compass,
  Landmark,
  MapPin,
  Languages,
  Award,
  Map,
  Waves,
  Users,
  User,
  Baby,
  Smile,
  Gift,
  Heart,
  Home,
  Briefcase,
  Cake,
  Sparkles,
  Hand,
  Wrench,
  Footprints,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Zap,
  CheckCircle2,
  Lightbulb,
  MessageSquare,
  Headphones,
  Volume2,
  Eye,
  PenTool,
  GraduationCap,
  Brain,
  Clock,
  AlertCircle,
  Utensils,
  Coffee,
  Flame,
  Moon,
  Sun,
  Droplet,
  Shirt,
  Activity,
  Music,
  Trophy,
  Plane,
  DoorOpen,
  RotateCw,
  Lock,
  ShoppingBag,
  Tag,
  CreditCard,
  Coins,
  Wallet,
  Search,
  HelpCircle,
  ThumbsUp,
  Star,
  Play,
  Check,
  Settings,
  Info,
  Package,
  Layers,
  Hammer,
  Car,
  Phone,
  Send,
  Inbox,
  Maximize2,
  Minimize2,
  Scissors,
  Circle,
  Snowflake,
  Shield,
  Feather,
  Wifi,
  Wind,
  Cloud,
  Calendar,
  Hash,
  Ruler,
  Percent,
  Laptop,
  Monitor,
  Keyboard,
  Mouse,
  Smartphone,
  FileText,
  Folder,
  Link2,
  Printer,
  Camera,
  Cpu,
  Code2,
  Bike,
  Mountain,
  Palette,
  Film,
  Trees,
} from "lucide-react";
import { ANIMALS_ART, VocabArtEntry } from "./vocabArt/AnimalsArt";
import { NATURE_ART } from "./vocabArt/NatureArt";
import { EVERYDAY_ART } from "./vocabArt/EverydayArt";
import { DOMAINS_ART } from "./vocabArt/DomainsArt";
import { MORE_ART } from "./vocabArt/MoreArt";
import { FlagSvg } from "./vocabArt/FlagIcon";

interface VocabIllustrationProps {
  iconKey: string;
  colorHex?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
  flagCode?: string;
  isAttraction?: boolean;
  badgeText?: string;
}

const SIZE_MAP = {
  sm: { box: "w-11 h-11 rounded-xl", svg: "w-8 h-8", icon: "w-5 h-5" },
  md: { box: "w-16 h-16 rounded-2xl", svg: "w-12 h-12", icon: "w-7 h-7" },
  lg: { box: "w-20 h-20 rounded-3xl", svg: "w-14 h-14", icon: "w-9 h-9" },
};

// Custom colorful minimalist vector illustrations for every word (zero emojis, crisp at any resolution)
const CUSTOM_ART: Record<string, VocabArtEntry> = {
  // === FRUITS ===
  apple: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 12c0-4 2-7 5-8" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <ellipse cx="29" cy="10" rx="5" ry="2.8" transform="rotate(-22 29 10)" fill="#22C55E" />
        <path d="M24 15c-6-4-14 0-14 10 0 9 7 17 12 17 1.2 0 1.5-.8 2-.8s.8.8 2 .8c5 0 12-8 12-17 0-10-8-14-14-10Z" fill="#EF4444" />
        <path d="M16 21c-1.5 2-2 5-1.5 8" stroke="#FCA5A5" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.8" />
      </svg>
    ),
  },
  banana: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M12 34c10 4 24-4 26-22l-3-2c-3 14-12 20-21 19l-2 5Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M35 10l2-2" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="12" cy="31.5" r="2" fill="#78350F" />
      </svg>
    ),
  },
  orange: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="26" r="14" fill="#FB923C" />
        <circle cx="19" cy="21" r="2.2" fill="#FED7AA" opacity="0.7" />
        <path d="M24 12v-4" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="29" cy="10" rx="5.5" ry="2.8" transform="rotate(-18 29 10)" fill="#22C55E" />
      </svg>
    ),
  },
  strawberry: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 13c-9 0-13 6-11 14 2 8 8 14 11 14s9-6 11-14c2-8-2-14-11-14Z" fill="#F43F5E" />
        <path d="M15 15l5-4 4 3 4-3 5 4-4 2-5-2-5 2-4-2Z" fill="#16A34A" />
        <circle cx="19" cy="23" r="1.2" fill="#FEF08A" />
        <circle cx="29" cy="23" r="1.2" fill="#FEF08A" />
        <circle cx="24" cy="27" r="1.2" fill="#FEF08A" />
        <circle cx="20" cy="32" r="1.2" fill="#FEF08A" />
        <circle cx="28" cy="32" r="1.2" fill="#FEF08A" />
      </svg>
    ),
  },
  watermelon: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 22a16 16 0 0 0 32 0H8Z" fill="#16A34A" />
        <path d="M11 22a13 13 0 0 0 26 0H11Z" fill="#DCFCE7" />
        <path d="M13 22a11 11 0 0 0 22 0H13Z" fill="#EF4444" />
        <circle cx="19" cy="26" r="1.2" fill="#1E293B" />
        <circle cx="24" cy="29" r="1.2" fill="#1E293B" />
        <circle cx="29" cy="26" r="1.2" fill="#1E293B" />
      </svg>
    ),
  },
  melon: {
    bg: "bg-lime-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="25" r="14" fill="#BEF264" stroke="#65A30D" strokeWidth="1.4" />
        <path d="M24 11c-5 4-5 24 0 28M24 11c5 4 5 24 0 28M11 25h26" stroke="#84CC16" strokeWidth="1.2" fill="none" opacity="0.7" />
      </svg>
    ),
  },
  lemon: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="24" cy="25" rx="14" ry="10.5" transform="rotate(-18 24 25)" fill="#FDE047" stroke="#EAB308" strokeWidth="1.5" />
        <circle cx="11" cy="29" r="2.2" fill="#FDE047" />
        <circle cx="37" cy="21" r="2.2" fill="#FDE047" />
        <path d="M17 20c3-2 7-2.5 10-1" stroke="#FEF9C3" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  pear: {
    bg: "bg-lime-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 12V7" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M24 13c-5 0-6 6-7 10-2 5-5 7-5 11 0 5 5 8 12 8s12-3 12-8c0-4-3-6-5-11-1-4-2-10-7-10Z" fill="#A3E635" />
        <path d="M17 31c-1 2 0 4 1.5 5" stroke="#ECFCCB" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  peach: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="26" r="13" fill="#FDBA74" />
        <path d="M24 13c-3 4-3 22 0 26" stroke="#EA580C" strokeWidth="1.2" opacity="0.35" fill="none" />
        <ellipse cx="28" cy="11" rx="5" ry="2.6" transform="rotate(-18 28 11)" fill="#22C55E" />
      </svg>
    ),
  },
  kiwi: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <circle cx="24" cy="24" r="14" fill="#92400E" />
        <circle cx="24" cy="24" r="11.5" fill="#84CC16" />
        <ellipse cx="24" cy="24" rx="4.5" ry="3.8" fill="#ECFCCB" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <circle
            key={deg}
            cx={24 + Math.cos((deg * Math.PI) / 180) * 6.8}
            cy={24 + Math.sin((deg * Math.PI) / 180) * 6.8}
            r="1.1"
            fill="#1E293B"
          />
        ))}
      </svg>
    ),
  },
  mango: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M16 14c7-5 20-2 22 9 2 10-8 19-18 17-9-2-11-11-8-18 1-3 2-6 4-8Z" fill="#F59E0B" />
        <path d="M22 14c3-2 7-1 9 2" stroke="#FDE68A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <ellipse cx="20" cy="11" rx="4.5" ry="2.2" transform="rotate(20 20 11)" fill="#16A34A" />
      </svg>
    ),
  },
  plum: {
    bg: "bg-purple-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 12V7" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="24" cy="26" rx="12" ry="13.5" fill="#7E22CE" />
        <path d="M18 20c-1.5 3-1.5 7 0 10" stroke="#D8B4FE" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.7" />
      </svg>
    ),
  },
  pineapple: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 18l-6-10 6 4 6-4-6 10ZM19 19l-8-4 8 0M29 19l8-4-8 0" fill="#16A34A" />
        <ellipse cx="24" cy="30" rx="10" ry="12" fill="#F59E0B" />
        <path d="M17 26l14 8M31 26l-14 8M20 21l8 16M28 21l-8 16" stroke="#FEF08A" strokeWidth="1.2" opacity="0.7" />
      </svg>
    ),
  },
  raspberry: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M19 13l5-4 5 4" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {[[20,19],[28,19],[24,21],[17,26],[24,26],[31,26],[20,33],[28,33],[24,36]].map(([cx,cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="4.5" fill="#DB2777" />
        ))}
        <circle cx="19" cy="24" r="1.2" fill="#FBCFE8" />
        <circle cx="27" cy="24" r="1.2" fill="#FBCFE8" />
      </svg>
    ),
  },
  fig: {
    bg: "bg-purple-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 10c-3 0-4 7-7 11-4 5-6 8-6 12 0 6 6 10 13 10s13-4 13-10c0-4-2-7-6-12-3-4-4-11-7-11Z" fill="#581C87" />
        <path d="M24 18c-3 0-4 5-5 8-2 4-3 5-3 7 0 4 4 6 8 6s8-2 8-6c0-2-1-3-3-7-1-3-2-8-5-8Z" fill="#F43F5E" opacity="0.6" />
      </svg>
    ),
  },
  pomegranate: {
    bg: "bg-rose-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M19 14l2-5 3 3 3-3 2 5H19Z" fill="#991B1B" />
        <circle cx="24" cy="27" r="13" fill="#BE123C" />
        <circle cx="19" cy="23" r="2.2" fill="#FDA4AF" opacity="0.7" />
        <circle cx="27" cy="28" r="1.4" fill="#FFE4E6" />
        <circle cx="22" cy="31" r="1.4" fill="#FFE4E6" />
      </svg>
    ),
  },

  // === VEGETABLES ===
  tomato: {
    bg: "bg-red-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="24" cy="27" rx="14" ry="12" fill="#DC2626" />
        <path d="M16 17l5-2 3-4 3 4 5 2-4 2-4-1-4 1-4-2Z" fill="#16A34A" />
        <path d="M16 25c0-3 2-5 4-6" stroke="#FCA5A5" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  cucumber: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="8" y="20" width="32" height="11" rx="5.5" transform="rotate(-24 24 25.5)" fill="#16A34A" />
        <circle cx="18" cy="27" r="1.2" fill="#86EFAC" />
        <circle cx="25" cy="24" r="1.2" fill="#86EFAC" />
        <circle cx="31" cy="21" r="1.2" fill="#86EFAC" />
      </svg>
    ),
  },
  carrot: {
    bg: "bg-orange-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M31 12c2-4 6-5 8-3M30 14c4-2 8-1 9 2M28 11c-1-4 2-7 5-7" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M11 39l14-24a5 5 0 0 1 7 7L11 39Z" fill="#F97316" />
        <path d="M22 21l4 4M18 27l3 3" stroke="#FED7AA" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  onion: {
    bg: "bg-purple-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 9c0 5-13 9-13 20 0 7 6 11 13 11s13-4 13-11c0-11-13-15-13-20Z" fill="#9333EA" />
        <path d="M24 13c-5 5-7 13-4 24M24 13c5 5 7 13 4 24" stroke="#E9D5FF" strokeWidth="1.4" fill="none" opacity="0.7" />
      </svg>
    ),
  },
  garlic: {
    bg: "bg-slate-100",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 9c0 5-12 10-12 19 0 6 5 10 12 10s12-4 12-10c0-9-12-14-12-19Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.8" />
        <path d="M24 14c-4 6-4 18 0 24M24 14c4 6 4 18 0 24" stroke="#CBD5E1" strokeWidth="1.4" fill="none" />
      </svg>
    ),
  },
  potato: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M11 25c-1-8 7-13 15-12 9 1 14 7 12 15-2 7-10 11-18 9-6-1-9-6-9-12Z" fill="#D97706" opacity="0.75" />
        <circle cx="19" cy="22" r="1.3" fill="#78350F" opacity="0.6" />
        <circle cx="29" cy="28" r="1.3" fill="#78350F" opacity="0.6" />
        <circle cx="24" cy="31" r="1" fill="#78350F" opacity="0.5" />
      </svg>
    ),
  },
  pepper: {
    bg: "bg-red-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 14V9" stroke="#15803D" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M16 15c-4 0-6 4-6 10 0 9 4 15 9 15 2 0 3-1 5-1s3 1 5 1c5 0 9-6 9-15 0-6-2-10-6-10-3 0-5 2-8 2s-5-2-8-2Z" fill="#EF4444" />
        <path d="M17 20c-1 3-1 7 0 11" stroke="#FCA5A5" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  broccoli: {
    bg: "bg-emerald-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M20 26h8l2 14h-12l2-14Z" fill="#86EFAC" />
        <circle cx="17" cy="21" r="7" fill="#15803D" />
        <circle cx="31" cy="21" r="7" fill="#15803D" />
        <circle cx="24" cy="16" r="8" fill="#16A34A" />
      </svg>
    ),
  },
  eggplant: {
    bg: "bg-purple-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M27 12c-3 4-14 10-15 20-1 6 4 10 10 9 10-2 15-17 13-25l-8-4Z" fill="#581C87" />
        <path d="M25 13l5-5 5 5-3 5-7-5Z" fill="#16A34A" />
        <path d="M18 29c1-3 3-6 6-8" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  corn: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <ellipse cx="24" cy="23" rx="8" ry="13" fill="#FACC15" />
        <path d="M16 25c-4 3-4 11 4 15M32 25c4 3 4 11-4 15" fill="#16A34A" />
        <path d="M18 18h12M17 24h14M18 30h12" stroke="#CA8A04" strokeWidth="1.2" opacity="0.5" />
      </svg>
    ),
  },
  mushroom: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="19" y="24" width="10" height="15" rx="4" fill="#FDE68A" />
        <path d="M10 26a14 14 0 0 1 28 0H10Z" fill="#B45309" />
      </svg>
    ),
  },
  cheese: {
    bg: "bg-yellow-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M8 31l16-16 16 16H8Z" fill="#FDE047" />
        <rect x="8" y="27" width="32" height="11" rx="2" fill="#FACC15" />
        <circle cx="17" cy="32" r="2.2" fill="#EAB308" />
        <circle cx="29" cy="33" r="1.8" fill="#EAB308" />
        <circle cx="24" cy="25" r="1.5" fill="#EAB308" />
      </svg>
    ),
  },
  bread: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M10 28c0-9 6-14 14-14s14 5 14 14v5a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4v-5Z" fill="#D97706" />
        <path d="M18 19l3 5M24 18l3 5M30 20l2 4" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  water: {
    bg: "bg-sky-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path d="M24 9c6 8 11 15 11 21a11 11 0 1 1-22 0c0-6 5-13 11-21Z" fill="#0EA5E9" />
        <path d="M19 30a5 5 0 0 0 4 5" stroke="#E0F2FE" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  honey: {
    bg: "bg-amber-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="13" y="17" width="22" height="21" rx="8" fill="#F59E0B" />
        <rect x="15" y="11" width="18" height="6" rx="2" fill="#78350F" />
        <path d="M17 24c2 3 5 0 7 2s5-1 7 2" stroke="#FEF3C7" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  cake: {
    bg: "bg-pink-50",
    svg: (
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <rect x="10" y="23" width="28" height="15" rx="4" fill="#F472B6" />
        <path d="M10 26c3 3 5-3 9 0s5-3 10 0 6-3 9 0v-3H10v3Z" fill="#FEF3C7" />
        <rect x="22.5" y="13" width="3" height="10" rx="1" fill="#60A5FA" />
        <circle cx="24" cy="11" r="2.2" fill="#FBBF24" />
      </svg>
    ),
  },
};

const ALL_ART: Record<string, VocabArtEntry> = {
  ...CUSTOM_ART,
  ...ANIMALS_ART,
  ...NATURE_ART,
  ...EVERYDAY_ART,
  ...DOMAINS_ART,
  ...MORE_ART,
};

const LUCIDE_MAP: Record<
  string,
  { Icon: React.ComponentType<{ className?: string }>; bg: string; color: string }
> = {
  globe: { Icon: Globe, bg: "bg-blue-50", color: "text-blue-600" },
  flag: { Icon: Flag, bg: "bg-indigo-50", color: "text-indigo-600" },
  compass: { Icon: Compass, bg: "bg-teal-50", color: "text-teal-600" },
  landmark: { Icon: Landmark, bg: "bg-amber-50", color: "text-amber-700" },
  map_pin: { Icon: MapPin, bg: "bg-rose-50", color: "text-rose-600" },
  languages: { Icon: Languages, bg: "bg-violet-50", color: "text-violet-600" },
  badge: { Icon: Award, bg: "bg-blue-50", color: "text-blue-600" },
  map: { Icon: Map, bg: "bg-emerald-50", color: "text-emerald-600" },
  waves: { Icon: Waves, bg: "bg-sky-50", color: "text-sky-600" },
  users: { Icon: Users, bg: "bg-blue-50", color: "text-blue-600" },
  user: { Icon: User, bg: "bg-slate-100", color: "text-slate-600" },
  baby: { Icon: Baby, bg: "bg-pink-50", color: "text-pink-600" },
  smile: { Icon: Smile, bg: "bg-amber-50", color: "text-amber-600" },
  gift: { Icon: Gift, bg: "bg-rose-50", color: "text-rose-600" },
  heart: { Icon: Heart, bg: "bg-rose-50", color: "text-rose-500" },
  home: { Icon: Home, bg: "bg-amber-50", color: "text-amber-700" },
  briefcase: { Icon: Briefcase, bg: "bg-slate-100", color: "text-slate-700" },
  cake: { Icon: Cake, bg: "bg-pink-50", color: "text-pink-600" },
  sparkles: { Icon: Sparkles, bg: "bg-violet-50", color: "text-violet-600" },
  hand: { Icon: Hand, bg: "bg-amber-50", color: "text-amber-600" },
  wrench: { Icon: Wrench, bg: "bg-slate-100", color: "text-slate-600" },
  footprints: { Icon: Footprints, bg: "bg-emerald-50", color: "text-emerald-600" },
  arrow_right: { Icon: ArrowRight, bg: "bg-blue-50", color: "text-blue-600" },
  arrow_up: { Icon: ArrowUp, bg: "bg-emerald-50", color: "text-emerald-600" },
  arrow_down: { Icon: ArrowDown, bg: "bg-amber-50", color: "text-amber-600" },
  zap: { Icon: Zap, bg: "bg-amber-50", color: "text-amber-500" },
  check_circle: { Icon: CheckCircle2, bg: "bg-emerald-50", color: "text-emerald-600" },
  lightbulb: { Icon: Lightbulb, bg: "bg-yellow-50", color: "text-amber-600" },
  message: { Icon: MessageSquare, bg: "bg-blue-50", color: "text-blue-600" },
  headphones: { Icon: Headphones, bg: "bg-indigo-50", color: "text-indigo-600" },
  volume: { Icon: Volume2, bg: "bg-sky-50", color: "text-sky-600" },
  eye: { Icon: Eye, bg: "bg-indigo-50", color: "text-indigo-600" },
  book: { Icon: BookOpen, bg: "bg-blue-50", color: "text-blue-600" },
  pen: { Icon: PenTool, bg: "bg-slate-100", color: "text-slate-700" },
  graduation: { Icon: GraduationCap, bg: "bg-indigo-50", color: "text-indigo-600" },
  brain: { Icon: Brain, bg: "bg-violet-50", color: "text-violet-600" },
  clock: { Icon: Clock, bg: "bg-teal-50", color: "text-teal-600" },
  alert: { Icon: AlertCircle, bg: "bg-rose-50", color: "text-rose-500" },
  utensils: { Icon: Utensils, bg: "bg-amber-50", color: "text-amber-700" },
  coffee: { Icon: Coffee, bg: "bg-amber-50", color: "text-amber-800" },
  flame: { Icon: Flame, bg: "bg-orange-50", color: "text-orange-600" },
  moon: { Icon: Moon, bg: "bg-indigo-50", color: "text-indigo-600" },
  sun: { Icon: Sun, bg: "bg-amber-50", color: "text-amber-500" },
  droplet: { Icon: Droplet, bg: "bg-sky-50", color: "text-sky-600" },
  shirt: { Icon: Shirt, bg: "bg-blue-50", color: "text-blue-600" },
  activity: { Icon: Activity, bg: "bg-emerald-50", color: "text-emerald-600" },
  music: { Icon: Music, bg: "bg-violet-50", color: "text-violet-600" },
  trophy: { Icon: Trophy, bg: "bg-amber-50", color: "text-amber-600" },
  plane: { Icon: Plane, bg: "bg-sky-50", color: "text-sky-600" },
  door: { Icon: DoorOpen, bg: "bg-slate-100", color: "text-slate-700" },
  rotate: { Icon: RotateCw, bg: "bg-blue-50", color: "text-blue-600" },
  lock: { Icon: Lock, bg: "bg-slate-100", color: "text-slate-600" },
  shopping_bag: { Icon: ShoppingBag, bg: "bg-pink-50", color: "text-pink-600" },
  tag: { Icon: Tag, bg: "bg-amber-50", color: "text-amber-600" },
  credit_card: { Icon: CreditCard, bg: "bg-indigo-50", color: "text-indigo-600" },
  coins: { Icon: Coins, bg: "bg-yellow-50", color: "text-amber-600" },
  wallet: { Icon: Wallet, bg: "bg-amber-50", color: "text-amber-800" },
  search: { Icon: Search, bg: "bg-blue-50", color: "text-blue-600" },
  help: { Icon: HelpCircle, bg: "bg-violet-50", color: "text-violet-600" },
  thumbs_up: { Icon: ThumbsUp, bg: "bg-emerald-50", color: "text-emerald-600" },
  star: { Icon: Star, bg: "bg-amber-50", color: "text-amber-500" },
  play: { Icon: Play, bg: "bg-blue-50", color: "text-blue-600" },
  check: { Icon: Check, bg: "bg-emerald-50", color: "text-emerald-600" },
  settings: { Icon: Settings, bg: "bg-slate-100", color: "text-slate-600" },
  info: { Icon: Info, bg: "bg-blue-50", color: "text-blue-600" },
  package: { Icon: Package, bg: "bg-amber-50", color: "text-amber-700" },
  layers: { Icon: Layers, bg: "bg-indigo-50", color: "text-indigo-600" },
  hammer: { Icon: Hammer, bg: "bg-slate-100", color: "text-slate-700" },
  car: { Icon: Car, bg: "bg-blue-50", color: "text-blue-600" },
  phone: { Icon: Phone, bg: "bg-blue-50", color: "text-blue-600" },
  send: { Icon: Send, bg: "bg-sky-50", color: "text-sky-600" },
  inbox: { Icon: Inbox, bg: "bg-indigo-50", color: "text-indigo-600" },
  maximize: { Icon: Maximize2, bg: "bg-blue-50", color: "text-blue-600" },
  minimize: { Icon: Minimize2, bg: "bg-slate-100", color: "text-slate-600" },
  scissors: { Icon: Scissors, bg: "bg-rose-50", color: "text-rose-600" },
  circle: { Icon: Circle, bg: "bg-slate-100", color: "text-slate-500" },
  planet_mercury: { Icon: Circle, bg: "bg-stone-100", color: "text-stone-600" },
  planet_venus: { Icon: Circle, bg: "bg-amber-50", color: "text-amber-600" },
  planet_earth: { Icon: Globe, bg: "bg-sky-50", color: "text-sky-600" },
  planet_mars: { Icon: Circle, bg: "bg-rose-50", color: "text-rose-600" },
  planet_jupiter: { Icon: Circle, bg: "bg-orange-50", color: "text-orange-600" },
  planet_saturn: { Icon: Circle, bg: "bg-yellow-50", color: "text-yellow-700" },
  planet_uranus: { Icon: Circle, bg: "bg-cyan-50", color: "text-cyan-600" },
  planet_neptune: { Icon: Circle, bg: "bg-indigo-50", color: "text-indigo-600" },
  planet_pluto: { Icon: Circle, bg: "bg-violet-50", color: "text-violet-600" },
  neck: { Icon: User, bg: "bg-teal-50", color: "text-teal-600" },
  throat: { Icon: Activity, bg: "bg-rose-50", color: "text-rose-600" },
  abdomen: { Icon: Activity, bg: "bg-amber-50", color: "text-amber-600" },
  stomach: { Icon: Activity, bg: "bg-orange-50", color: "text-orange-600" },
  intestine: { Icon: Activity, bg: "bg-pink-50", color: "text-pink-600" },
  organ: { Icon: Heart, bg: "bg-rose-50", color: "text-rose-600" },
  lungs: { Icon: Activity, bg: "bg-sky-50", color: "text-sky-600" },
  kidney: { Icon: Activity, bg: "bg-red-50", color: "text-red-600" },
  bone: { Icon: Activity, bg: "bg-stone-100", color: "text-stone-600" },
  muscle: { Icon: Activity, bg: "bg-rose-50", color: "text-rose-600" },
  skin: { Icon: Hand, bg: "bg-pink-50", color: "text-pink-600" },
  chest: { Icon: User, bg: "bg-blue-50", color: "text-blue-600" },
  body: { Icon: User, bg: "bg-teal-50", color: "text-teal-600" },
  ankle: { Icon: Footprints, bg: "bg-emerald-50", color: "text-emerald-600" },
  wrist: { Icon: Hand, bg: "bg-amber-50", color: "text-amber-600" },
  shoulder: { Icon: User, bg: "bg-indigo-50", color: "text-indigo-600" },
  tongue: { Icon: Activity, bg: "bg-rose-50", color: "text-rose-600" },
  tooth: { Icon: Smile, bg: "bg-sky-50", color: "text-sky-600" },
  root: { Icon: Activity, bg: "bg-amber-50", color: "text-amber-700" },
  nerve: { Icon: Zap, bg: "bg-yellow-50", color: "text-yellow-700" },
  ligament: { Icon: Link2, bg: "bg-teal-50", color: "text-teal-600" },
  bite: { Icon: Smile, bg: "bg-indigo-50", color: "text-indigo-600" },
  xray: { Icon: Eye, bg: "bg-slate-100", color: "text-slate-700" },
  filling: { Icon: Circle, bg: "bg-blue-50", color: "text-blue-600" },
  implant: { Icon: Circle, bg: "bg-stone-100", color: "text-stone-700" },
  braces: { Icon: Smile, bg: "bg-violet-50", color: "text-violet-600" },
  impression: { Icon: Layers, bg: "bg-amber-50", color: "text-amber-700" },
  scanner: { Icon: Search, bg: "bg-cyan-50", color: "text-cyan-600" },
  instrument: { Icon: Wrench, bg: "bg-slate-100", color: "text-slate-700" },
  material: { Icon: Layers, bg: "bg-emerald-50", color: "text-emerald-700" },
  clipboard: { Icon: FileText, bg: "bg-blue-50", color: "text-blue-600" },
  clinic: { Icon: Briefcase, bg: "bg-teal-50", color: "text-teal-600" },
  jaw: { Icon: User, bg: "bg-rose-50", color: "text-rose-600" },
  snowflake: { Icon: Snowflake, bg: "bg-sky-50", color: "text-sky-500" },
  shield: { Icon: Shield, bg: "bg-emerald-50", color: "text-emerald-600" },
  feather: { Icon: Feather, bg: "bg-teal-50", color: "text-teal-600" },
  wifi: { Icon: Wifi, bg: "bg-blue-50", color: "text-blue-600" },
  wind: { Icon: Wind, bg: "bg-slate-100", color: "text-slate-500" },
  cloud: { Icon: Cloud, bg: "bg-sky-50", color: "text-sky-500" },
  calendar: { Icon: Calendar, bg: "bg-teal-50", color: "text-teal-600" },
  hash: { Icon: Hash, bg: "bg-amber-50", color: "text-amber-700" },
  ruler: { Icon: Ruler, bg: "bg-blue-50", color: "text-blue-600" },
  percent: { Icon: Percent, bg: "bg-rose-50", color: "text-rose-600" },
  award: { Icon: Award, bg: "bg-amber-50", color: "text-amber-600" },
  laptop: { Icon: Laptop, bg: "bg-slate-100", color: "text-slate-700" },
  monitor: { Icon: Monitor, bg: "bg-blue-50", color: "text-blue-600" },
  keyboard: { Icon: Keyboard, bg: "bg-slate-100", color: "text-slate-700" },
  mouse: { Icon: Mouse, bg: "bg-slate-100", color: "text-slate-600" },
  smartphone: { Icon: Smartphone, bg: "bg-indigo-50", color: "text-indigo-600" },
  file: { Icon: FileText, bg: "bg-blue-50", color: "text-blue-600" },
  folder: { Icon: Folder, bg: "bg-amber-50", color: "text-amber-600" },
  link: { Icon: Link2, bg: "bg-violet-50", color: "text-violet-600" },
  printer: { Icon: Printer, bg: "bg-slate-100", color: "text-slate-700" },
  camera: { Icon: Camera, bg: "bg-indigo-50", color: "text-indigo-600" },
  cpu: { Icon: Cpu, bg: "bg-slate-100", color: "text-slate-700" },
  code: { Icon: Code2, bg: "bg-blue-50", color: "text-blue-600" },
  bike: { Icon: Bike, bg: "bg-emerald-50", color: "text-emerald-600" },
  mountain: { Icon: Mountain, bg: "bg-teal-50", color: "text-teal-700" },
  palette: { Icon: Palette, bg: "bg-rose-50", color: "text-rose-600" },
  film: { Icon: Film, bg: "bg-indigo-50", color: "text-indigo-600" },
  trees: { Icon: Trees, bg: "bg-emerald-50", color: "text-emerald-600" },
};

export const VocabIllustration: React.FC<VocabIllustrationProps> = ({
  iconKey,
  colorHex,
  size = "md",
  label,
  flagCode,
  isAttraction,
  badgeText,
}) => {
  const dims = SIZE_MAP[size];

  // 1. Country flag (crisp SVG, zero emojis)
  if (flagCode && !isAttraction) {
    return (
      <div
        className={`${dims.box} bg-slate-50 flex items-center justify-center shrink-0 border border-slate-200/80 p-1.5 overflow-hidden`}
        aria-label={label || "Steag"}
      >
        <div className="w-full h-auto aspect-[3/2] rounded-md overflow-hidden shadow-xs border border-black/5">
          <FlagSvg code={flagCode} />
        </div>
      </div>
    );
  }

  // 2. Tourist attraction paired with mini flag corner badge
  if (flagCode && isAttraction) {
    return (
      <div
        className={`relative ${dims.box} bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200/60`}
        aria-label={label || "Atracție turistică"}
      >
        <Landmark className={dims.icon} />
        <div className="absolute -bottom-1 -right-1 w-5 h-3.5 rounded-[3px] overflow-hidden border border-white shadow-xs">
          <FlagSvg code={flagCode} />
        </div>
      </div>
    );
  }

  // 3. Exact color swatch for the "Colors" family
  if (iconKey === "swatch" && colorHex) {
    const isLight = colorHex.toUpperCase() === "#FFFFFF";
    return (
      <div
        className={`${dims.box} flex items-center justify-center shrink-0 bg-slate-50 border border-slate-200/80 p-1.5`}
        aria-label={label || "Culoare"}
      >
        <div
          className={`w-full h-full rounded-xl ${isLight ? "border border-slate-300" : "shadow-inner"}`}
          style={{ backgroundColor: colorHex }}
        />
      </div>
    );
  }

  // 4. Typographic badge for Numbers, Ordinals, Days, and Months
  if (badgeText) {
    const isLong = badgeText.length >= 3;
    const sizeText =
      size === "sm"
        ? isLong
          ? "text-[11px]"
          : "text-sm"
        : size === "lg"
          ? isLong
            ? "text-lg"
            : "text-2xl"
          : isLong
            ? "text-xs"
            : "text-lg";

    return (
      <div
        className={`${dims.box} bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-200/60 font-extrabold font-display tracking-tight ${sizeText}`}
        aria-hidden="true"
      >
        {badgeText}
      </div>
    );
  }

  // 5. Custom flat-vector illustration
  const custom = ALL_ART[iconKey];
  if (custom) {
    return (
      <div
        className={`${dims.box} ${custom.bg} flex items-center justify-center shrink-0 border border-black/5`}
        aria-hidden="true"
      >
        <div className={dims.svg}>{custom.svg}</div>
      </div>
    );
  }

  // 6. Crisp semantic Lucide icon fallback
  const lucide = LUCIDE_MAP[iconKey];
  if (lucide) {
    const { Icon, bg, color } = lucide;
    return (
      <div
        className={`${dims.box} ${bg} ${color} flex items-center justify-center shrink-0 border border-black/5`}
        aria-hidden="true"
      >
        <Icon className={dims.icon} />
      </div>
    );
  }

  return (
    <div
      className={`${dims.box} bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-black/5`}
      aria-hidden="true"
    >
      <BookOpen className={dims.icon} />
    </div>
  );
};
