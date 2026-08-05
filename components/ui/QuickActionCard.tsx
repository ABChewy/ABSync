import Link from "next/link";
import { ChevronRight, LucideIcon } from "lucide-react";

type QuickActionCardProps = {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export function QuickActionCard({
  href,
  title,
  description,
  icon: Icon,
}: QuickActionCardProps) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-200 hover:border-[#4A9EFF]/40 hover:bg-white/[0.05]"
    >
      <div className="flex items-center gap-4">
        <div className="rounded-xl bg-[#4A9EFF]/10 p-3">
          <Icon
            size={22}
            className="text-[#4A9EFF]"
          />
        </div>

        <div>
          <h3 className="font-medium">
            {title}
          </h3>

          <p className="text-sm text-muted">
            {description}
          </p>
        </div>
      </div>

      <ChevronRight
        size={20}
        className="text-muted"
      />
    </Link>
  );
}