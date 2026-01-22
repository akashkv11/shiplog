import { use } from "react";

export default function Stats({
  promise,
}: {
  promise: Promise<{ total: number; newest: string }>;
}) {
  const stats = use(promise);

  return (
    <section style={{ border: "1px solid #ccc", padding: 12, borderRadius: 8 }}>
      <h2>Stats</h2>
      <p>Total: {stats.total}</p>
      <p>Newest: {stats.newest}</p>
    </section>
  );
}
