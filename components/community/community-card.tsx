import { ExternalLink } from "lucide-react";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { cn } from "@/lib/utils";

interface CommunityLink {
  title: string;
  description: string;
  icon: any;
  href: string;
  color: string;
  features?: string[];
  badge?: string;
}

interface CommunityCardProps {
  link: CommunityLink;
}

const colorClasses: { [key: string]: { bg: string; border: string; hover: string; icon: string; badge: string } } = {
  indigo: {
    bg: "bg-indigo-500/5",
    border: "border-indigo-500/20",
    hover: "hover:bg-indigo-500/10 hover:border-indigo-500/50",
    icon: "bg-indigo-500/10 text-indigo-500",
    badge: "bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30",
  },
  slate: {
    bg: "bg-slate-500/5",
    border: "border-slate-500/20",
    hover: "hover:bg-slate-500/10 hover:border-slate-500/50",
    icon: "bg-slate-500/10 text-slate-500",
    badge: "bg-slate-500/20 text-slate-600 dark:text-slate-400 border border-slate-500/30",
  },
  blue: {
    bg: "bg-blue-500/5",
    border: "border-blue-500/20",
    hover: "hover:bg-blue-500/10 hover:border-blue-500/50",
    icon: "bg-blue-500/10 text-blue-500",
    badge: "bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/30",
  },
  sky: {
    bg: "bg-sky-500/5",
    border: "border-sky-500/20",
    hover: "hover:bg-sky-500/10 hover:border-sky-500/50",
    icon: "bg-sky-500/10 text-sky-500",
    badge: "bg-sky-500/20 text-sky-600 dark:text-sky-400 border border-sky-500/30",
  },
  red: {
    bg: "bg-red-500/5",
    border: "border-red-500/20",
    hover: "hover:bg-red-500/10 hover:border-red-500/50",
    icon: "bg-red-500/10 text-red-500",
    badge: "bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/30",
  },
};

export default function CommunityCard({ link }: CommunityCardProps) {
  const colors = colorClasses[link.color] || colorClasses.slate;

  return (
    <Link
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex flex-col gap-4 p-6 rounded-2xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
        colors.bg,
        colors.border,
        colors.hover
      )}
    >
      <div className="flex items-start justify-between">
        <div className={cn("p-3 rounded-lg", colors.icon)}>
          {link.icon && <link.icon className="w-6 h-6" />}
        </div>
        <div className="flex flex-col items-end gap-2">
          {link.badge && (
            <span className={cn("text-xs font-semibold px-3 py-1 rounded-full", colors.badge)}>
              {link.badge}
            </span>
          )}
          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-bold text-lg">{link.title}</h3>
        <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
          {link.description}
        </p>
      </div>

      {link.features && link.features.length > 0 && (
        <div className="flex flex-col gap-2 pt-2 border-t border-border">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Features
          </p>
          <ul className="space-y-1">
            {link.features.map((feature, index) => (
              <li key={index} className="text-xs text-muted-foreground flex items-center gap-2 group-hover:text-foreground transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Link>
  );
}
