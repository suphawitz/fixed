export default function SectionLabel({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <p className={`text-sm font-medium tracking-tight ${className}`}>{text}</p>
  );
}
