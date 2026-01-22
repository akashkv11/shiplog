import { use } from "react";

export default function Messages({ promise }: { promise: Promise<string[]> }) {
  const messages = use(promise);

  return (
    <section style={{ border: "1px solid #ccc", padding: 12, borderRadius: 8 }}>
      <h2>Messages</h2>
      <ul>
        {messages.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
    </section>
  );
}
