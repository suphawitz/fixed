export default function CurveDivider({
  tone,
  flip = false,
  static: isStatic = false,
  className = "",
}: {
  tone: "white" | "black";
  flip?: boolean;
  static?: boolean;
  className?: string;
}) {
  const fill = tone === "white" ? "#ffffff" : "#141414";
  const position = isStatic
    ? "relative"
    : `pointer-events-none absolute inset-x-0 ${flip ? "bottom-0" : "top-0"} z-10`;
  return (
    <div className={`curve-mask ${position} ${className}`} aria-hidden>
      <svg
        className={`w-full ${flip ? "rotate-180" : ""}`}
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        style={{ display: "block", height: "clamp(40px, 6vw, 90px)" }}
      >
        <path d="M0,0 H1440 V12 Q720,90 0,12 Z" fill={fill} />
      </svg>
    </div>
  );
}
