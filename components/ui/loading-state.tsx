export function LoadingState() {
  return (
    <div className="grid gap-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div className="card h-24 animate-pulse bg-slate-100" key={index} />
      ))}
    </div>
  );
}
