import {
  Apple,
  Atom,
  BookOpen,
  Bot,
  Briefcase,
  Bug,
  Building2,
  CircleDollarSign,
  CircleHelp,
  Cloud,
  Code,
  CreditCard,
  Dumbbell,
  GitCompare,
  GraduationCap,
  HeartPulse,
  House,
  Landmark,
  Layers,
  LifeBuoy,
  Mail,
  MessagesSquare,
  Newspaper,
  PenTool,
  Plane,
  RefreshCcw,
  Rocket,
  Server,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Timer,
  TrendingUp,
  Truck,
  UserPlus,
  Users,
  UtensilsCrossed,
  Webhook,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * Icon per menu link, keyed by path. Explicit imports (no `import *`) so
 * only these icons are bundled.
 */
const byPath: Record<string, LucideIcon> = {
  "/services/mobile-app-development": Smartphone,
  "/services/mobile-app-development/ios-app-development": Apple,
  "/services/mobile-app-development/android-app-development": Bot,
  "/services/mobile-app-development/cross-platform-app-development": Layers,
  "/services/mobile-app-development/flutter-app-development": Zap,
  "/services/mobile-app-development/react-native-app-development": Atom,
  "/services/mobile-app-development/custom-app-development": Code,
  "/services/app-design-engineering/mobile-app-design": PenTool,
  "/services/app-design-engineering/backend-development": Server,
  "/services/app-design-engineering/api-development": Webhook,
  "/services/quality-testing/mobile-app-testing": Bug,
  "/services/app-lifecycle/app-maintenance": LifeBuoy,
  "/services/app-lifecycle/app-modernization": RefreshCcw,

  "/solutions/mvp-development": Rocket,
  "/solutions/enterprise-app-development": Building2,
  "/solutions/business-app-development": Briefcase,
  "/solutions/on-demand-app-development": Timer,
  "/solutions/saas-app-development": Cloud,
  "/solutions/marketplace-app-development": Store,
  "/solutions/ai-mobile-app-development": Sparkles,
  "/solutions/app-modernization": RefreshCcw,

  "/industries/healthcare-app-development": HeartPulse,
  "/industries/fintech-app-development": CreditCard,
  "/industries/banking-app-development": Landmark,
  "/industries/ecommerce-app-development": ShoppingBag,
  "/industries/education-app-development": GraduationCap,
  "/industries/logistics-app-development": Truck,
  "/industries/real-estate-app-development": House,
  "/industries/food-delivery-app-development": UtensilsCrossed,
  "/industries/travel-app-development": Plane,
  "/industries/social-media-app-development": MessagesSquare,
  "/industries/fitness-app-development": Dumbbell,
  // On-demand lives under /solutions; IndustryArt looks icons up by slug.
  "/industries/on-demand-app-development": Timer,

  "/blog": Newspaper,
  "/resources": BookOpen,
  "/cost-pricing": CircleDollarSign,
  "/resources/app-development-process": Workflow,
  "/resources/ios-vs-android": GitCompare,
  "/resources/flutter-vs-react-native": GitCompare,
  "/resources/mobile-app-trends": TrendingUp,
  "/resources/faqs": CircleHelp,

  "/services": Layers,
  "/solutions": Sparkles,
  "/industries": Building2,
  "/technologies": Code,

  "/about": Users,
  "/contact": Mail,
};

export function iconFor(path: string): LucideIcon {
  if (byPath[path]) return byPath[path];
  if (path.startsWith("/hire-developers")) return UserPlus;
  return Smartphone;
}

/** Brand gradient per industry (Tailwind classes; all colors from the theme). */
export const industryTheme: Record<string, string> = {
  "healthcare-app-development": "from-[#0f766e] via-[#14b8a6] to-[#99f6e4]",
  "fintech-app-development": "from-[#1e1b4b] via-[#4f46e5] to-[#a5b4fc]",
  "banking-app-development": "from-[#0c1a33] via-[#1d4ed8] to-[#93c5fd]",
  "ecommerce-app-development": "from-[#831843] via-[#db2777] to-[#fbcfe8]",
  "education-app-development": "from-[#7c2d12] via-[#ea580c] to-[#fed7aa]",
  "logistics-app-development": "from-[#1f2937] via-[#475569] to-[#fcd34d]",
  "real-estate-app-development": "from-[#14532d] via-[#16a34a] to-[#bbf7d0]",
  "food-delivery-app-development": "from-[#7f1d1d] via-[#ef4444] to-[#fde68a]",
  "travel-app-development": "from-[#0c4a6e] via-[#0284c7] to-[#bae6fd]",
  "social-media-app-development": "from-[#4c1d95] via-[#c026d3] to-[#f9a8d4]",
  "fitness-app-development": "from-[#111827] via-[#e11d48] to-[#fb923c]",
  "on-demand-app-development": "from-[#312e81] via-[#7c3aed] to-[#fbbf24]",
};
