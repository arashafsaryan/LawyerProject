"use client";

import {
  Scale,
  Shield,
  Heart,
  Building2,
  Briefcase,
  FileText,
  Landmark,
  ScrollText,
  Phone,
  Search,
  Compass,
  ShieldCheck,
  HeartHandshake,
  Instagram,
  Linkedin,
  Send,
  MessageCircle,
  Star,
  Quote,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
  Clock,
  Mail,
  PhoneCall,
  ChevronDown,
  ChevronLeft,
  Menu,
  X,
  ArrowLeft,
  Eye,
  CalendarDays,
  User,
  Filter,
} from "lucide-react";

const icons = {
  scale: Scale,
  shield: Shield,
  heart: Heart,
  building: Building2,
  briefcase: Briefcase,
  "file-text": FileText,
  landmark: Landmark,
  scroll: ScrollText,
  phone: Phone,
  search: Search,
  compass: Compass,
  "shield-check": ShieldCheck,
  "heart-handshake": HeartHandshake,
  instagram: Instagram,
  linkedin: Linkedin,
  send: Send,
  "message-circle": MessageCircle,
  star: Star,
  quote: Quote,
  "check-circle": CheckCircle2,
  "alert-circle": AlertCircle,
  loader: Loader2,
  "map-pin": MapPin,
  clock: Clock,
  mail: Mail,
  "phone-call": PhoneCall,
  "chevron-down": ChevronDown,
  "chevron-left": ChevronLeft,
  menu: Menu,
  x: X,
  "arrow-left": ArrowLeft,
  eye: Eye,
  "calendar-days": CalendarDays,
  user: User,
  filter: Filter,
};

export default function Icon({
  name,
  size = 20,
  className = "",
  strokeWidth = 1.8,
}) {
  const Cmp = icons[name] || Scale;
  return (
    <Cmp
      size={size}
      className={className}
      strokeWidth={strokeWidth}
      aria-hidden="true"
    />
  );
}
