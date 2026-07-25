function LoadingSpinner() {
  return (
    <div className="flex min-h-[220px] items-center justify-center rounded-3xl border border-white/10 bg-slate-900/80 p-10 text-slate-300">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-400/30 border-t-cyan-300" />
        <span>Loading content...</span>
      </div>
    </div>
  );
}

export default LoadingSpinner;
