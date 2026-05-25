export function LoadingState() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {[0, 1, 2].map((item) => (
        <div key={item} className="h-32 animate-pulse rounded-xl border border-border/60 bg-muted/50" />
      ))}
    </div>
  );
}
