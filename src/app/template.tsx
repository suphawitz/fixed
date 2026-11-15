"use client";

// Re-mounts on navigation — appear animations replay on every route change.
export default function Template({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
