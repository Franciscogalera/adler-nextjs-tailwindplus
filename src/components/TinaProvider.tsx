"use client";

export default function TinaProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // TinaCMS visual editing is handled automatically via the admin panel
  // No additional provider needed for basic setup
  return <>{children}</>;
}
