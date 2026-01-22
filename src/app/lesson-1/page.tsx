import Lesson1Form from "@/components/Lesson1Form";
import { readFile } from "fs/promises";
import path from "path";

const FILE = path.join(process.cwd(), ".lesson1.txt");

async function getCount() {
  try {
    const s = await readFile(FILE, "utf8");
    return Number(s) || 0;
  } catch {
    return 0;
  }
}

export default async function Lesson1Page() {
  const count = await getCount();

  return (
    <main style={{ padding: 24 }}>
      <h1>Lesson 1: form action</h1>
      <p>Count: {count}</p>

      {/* TODO: form goes here */}
      <Lesson1Form />
    </main>
  );
}
