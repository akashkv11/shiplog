"use server";

import { writeFile, readFile } from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";

const FILE = path.join(process.cwd(), ".lesson1.txt");

async function getCount() {
  try {
    const s = await readFile(FILE, "utf8");
    return Number(s) || 0;
  } catch {
    return 0;
  }
}

async function setCount(n: number) {
  await writeFile(FILE, String(n), "utf8");
}

export async function incrementAction(
  prevState: { error?: string } | null,
  formData: FormData,
) {
  await new Promise((r) => setTimeout(r, 800));

  const current = await getCount();
  if (current >= 3) {
    return { error: "Max is 3. Delete .lesson1.txt to reset." };
  }

  await setCount(current + 1);
  revalidatePath("/lesson-1");
  return { error: undefined };
}
