import Lesson4Form from "@/components/Lesson4Form";
import { readFile } from "fs/promises";
import path from "path";

const FILE = path.join(process.cwd(), ".lesson4.json");

type Msg = { id: string; text: string; createdAt: number };

async function readMessages(): Promise<Msg[]> {
  try {
    const raw = await readFile(FILE, "utf8");
    return JSON.parse(raw) as Msg[];
  } catch {
    return [];
  }
}

export default async function Lesson4Page() {
  const messages = await readMessages();

  return (
    <main style={{ padding: 24 }}>
      <h1>Lesson 4: useOptimistic</h1>
      <Lesson4Form initialMessages={messages} />
    </main>
  );
}
