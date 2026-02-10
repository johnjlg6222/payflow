"use client";

export function AnimatedGradientBg() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-blob-1 absolute -left-40 -top-40 h-80 w-80 rounded-full bg-violet-400/20 blur-[100px]" />
      <div className="animate-blob-2 absolute -right-40 top-20 h-96 w-96 rounded-full bg-indigo-400/20 blur-[100px]" />
      <div className="animate-blob-3 absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-purple-400/15 blur-[100px]" />
    </div>
  );
}
