"use client";

export function Logo({ variant = "light", size = "default" }: { variant?: "light" | "dark"; size?: "default" | "small" }) {
  const textColor = variant === "dark" ? "text-white" : "text-slate-900";
  const sizeClass = size === "small" ? "text-lg" : "text-xl";

  return (
    <div className={`flex items-center gap-2 font-bold ${sizeClass} ${textColor}`}>
      <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 shadow-lg shadow-violet-500/25">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 1L16 5V13L9 17L2 13V5L9 1Z" stroke="white" strokeWidth="1.5" fill="none" />
          <path d="M5 7H11M5 9H13M5 11H10" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
      <span>PayFlow</span>
    </div>
  );
}
