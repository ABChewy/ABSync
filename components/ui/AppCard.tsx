import { ReactNode } from "react";

type AppCardProps = {
  children: ReactNode;
  className?: string;
};

export function AppCard({
  children,
  className = "",
}: AppCardProps) {
  return (
    <div
      className={`
        rounded-[28px]
        border
        border-white/10
        bg-gradient-to-b
        from-[#1D2740]
        via-[#182235]
        to-[#111827]
        shadow-[0_20px_60px_rgba(0,0,0,0.45)]
        transition-all
        duration-300
        hover:shadow-[0_25px_70px_rgba(74,158,255,0.18)]
        hover:border-[#4A9EFF]/40
        ${className}
      `}
    >
      {children}
    </div>
  );
}