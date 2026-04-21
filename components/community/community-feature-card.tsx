import { cn } from "@/lib/utils";

interface CommunityFeatureCardProps {
  title: string;
  description: string;
  icon: any;
}

export default function CommunityFeatureCard({ title, description, icon: Icon }: CommunityFeatureCardProps) {
  return (
    <div className="flex flex-col gap-3 p-6 rounded-xl border border-border hover:border-primary/50 transition-colors duration-300 bg-muted/30 hover:bg-muted/50">
      <div className="flex items-start gap-4">
        <div className="p-2 rounded-lg bg-primary/10">
          {Icon && <Icon className="w-6 h-6 text-primary" />}
        </div>
        <h3 className="font-bold text-base leading-tight">{title}</h3>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
