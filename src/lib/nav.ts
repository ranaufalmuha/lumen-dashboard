import {
  BellRing,
  ChartLine,
  FileText,
  LayoutDashboard,
  Palette,
  ReceiptText,
  Settings,
  ShieldCheck,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  description: string;
};

export type NavSection = {
  label: string;
  items: NavItem[];
};

export const NAV_SECTIONS: NavSection[] = [
  {
    label: "Workspace",
    items: [
      {
        href: "/",
        label: "Overview",
        icon: LayoutDashboard,
        description: "KPIs, revenue and recent activity",
      },
      {
        href: "/analytics",
        label: "Analytics",
        icon: ChartLine,
        description: "Traffic, channels and top pages",
      },
    ],
  },
  {
    label: "Manage",
    items: [
      {
        href: "/customers",
        label: "Customers",
        icon: Users,
        description: "Accounts, plans and contacts",
      },
      {
        href: "/posts",
        label: "Posts",
        icon: FileText,
        description: "Write and publish content",
      },
      {
        href: "/orders",
        label: "Orders",
        icon: ReceiptText,
        description: "Invoices and payments",
      },
    ],
  },
  {
    label: "Account",
    items: [
      {
        href: "/settings",
        label: "Settings",
        icon: Settings,
        description: "Profile, appearance, notifications and security",
      },
    ],
  },
];

export const SETTINGS_NAV: NavItem[] = [
  {
    href: "/settings/profile",
    label: "Profile",
    icon: User,
    description: "Your name, contact details and bio",
  },
  {
    href: "/settings/appearance",
    label: "Appearance",
    icon: Palette,
    description: "Theme and display preferences",
  },
  {
    href: "/settings/notifications",
    label: "Notifications",
    icon: BellRing,
    description: "Choose what you want to hear about",
  },
  {
    href: "/settings/security",
    label: "Security",
    icon: ShieldCheck,
    description: "Password, two-factor and sessions",
  },
];

export function isNavActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/settings") return pathname.startsWith("/settings");
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Map of static path segment → breadcrumb label. Dynamic segments are resolved by the caller. */
export const SEGMENT_LABELS: Record<string, string> = {
  analytics: "Analytics",
  customers: "Customers",
  posts: "Posts",
  orders: "Orders",
  settings: "Settings",
  profile: "Profile",
  appearance: "Appearance",
  notifications: "Notifications",
  security: "Security",
  new: "New post",
  login: "Sign in",
  signup: "Create account",
  "forgot-password": "Forgot password",
};

/** Signed-in user shown in the shell. Replace with your auth session when wiring a backend. */
export const CURRENT_USER = {
  name: "Amelia Hart",
  email: "amelia@lumen.app",
  role: "Workspace admin",
};
