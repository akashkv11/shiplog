"use server";

import path from "path";
import { readFile, writeFile } from "fs/promises";
import { revalidatePath } from "next/cache";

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

function id() {
  return `m_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`;
}

export async function addMessageAction(
  prev: { error?: string } | null,
  formData: FormData,
) {
  await new Promise((r) => setTimeout(r, 800));

  const text = String(formData.get("text") ?? "").trim();
  if (!text) return { error: "Message can't be empty." };

  // 👇 Simulate a server failure when text contains "fail"
  if (text.toLowerCase().includes("fail")) {
    return { error: "Simulated server error. Try a different message." };
  }

  // (Optionally also random failures)
  // if (Math.random() < 0.3) return { error: "Random server error. Try again." };

  const messages = await readMessages();
  const msg: Msg = { id: id(), text, createdAt: Date.now() };

  await writeFile(FILE, JSON.stringify([...messages, msg], null, 2), "utf8");

  revalidatePath("/lesson-4");
  return { error: undefined };
}
