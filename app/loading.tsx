export default function Loading() {
  return (
    <div className="container py-20 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-neon-pink/20 border-t-neon-pink animate-spin" />
        <div className="font-mono text-xs uppercase tracking-widest text-white/40">Loading</div>
      </div>
    </div>
  );
}
