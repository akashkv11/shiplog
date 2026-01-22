import { Suspense } from "react";
import Stats from "@/components/Lesson5Stats";
import Messages from "@/components/Lesson5Messages";

export default function Lesson5Page() {
  // Start both fetches immediately (in parallel)
  const messagesPromise = fetchMessages();
  const statsPromise = fetchStats();

  return (
    <main style={{ padding: 24, display: "grid", gap: 16, maxWidth: 560 }}>
      <h1>Lesson 5: use() + Suspense</h1>

      <Suspense
        fallback={
          <div style={{ border: "1px solid #ccc", padding: 12 }}>
            Loading messages…
          </div>
        }
      >
        <Messages promise={messagesPromise} />
      </Suspense>

      <Suspense
        fallback={
          <div style={{ border: "1px solid #ccc", padding: 12 }}>
            Loading stats…
          </div>
        }
      >
        <Stats promise={statsPromise} />
      </Suspense>
    </main>
  );
}

// Fake async resources
async function fetchMessages() {
  await new Promise((r) => setTimeout(r, 300));
  return ["hello", "react 19", "suspense is cool"];
}

async function fetchStats() {
  await new Promise((r) => setTimeout(r, 1500));
  return { total: 3, newest: "suspense is cool" };
}
