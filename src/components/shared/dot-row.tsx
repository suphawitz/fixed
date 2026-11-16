export default function DotRow({
  count,
  className = "",
}: {
  count: number;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-between ${className}`}
      aria-hidden
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          data-dot
          className="h-2 w-2 rounded-full bg-ink"
        />
      ))}
    </div>
  );
}
