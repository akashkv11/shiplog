"use client";
import { createContext } from "react";
import Viewer from "@/components/Lesson6Viewer";

export const UserContext = createContext<{ name: string } | null>(null);

export default function Lesson6Page() {
  // Pretend this comes from auth/session on the server
  const user = { name: "Akash" };

  return (
    <main style={{ padding: 24 }}>
      <h1>Lesson 6: use(Context)</h1>

      {/* New provider syntax also works: <UserContext value={...}> */}
      <UserContext.Provider value={user}>
        <Viewer showUser={true} />
        <Viewer showUser={false} />
      </UserContext.Provider>
    </main>
  );
}
