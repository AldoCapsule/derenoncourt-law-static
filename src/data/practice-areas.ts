import { Globe, Cpu, Building2, Scale } from "lucide-react";

export const practiceAreas = [
  {
    key: "internationalTrade" as const,
    slug: "international-trade",
    frSlug: "commerce-international",
    icon: Globe,
  },
  {
    key: "ipTech" as const,
    slug: "ip-tech",
    frSlug: "pi-technologie",
    icon: Cpu,
  },
  {
    key: "corporateBusiness" as const,
    slug: "corporate-business",
    frSlug: "droit-corporatif",
    icon: Building2,
  },
  {
    key: "generalLegal" as const,
    slug: "general-legal",
    frSlug: "services-generaux",
    icon: Scale,
  },
];
