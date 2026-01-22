"use client";

import { useRef } from "react";
import TextInput from "./Lesson7TextInput";

export default function FocusDemo() {
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
      <TextInput ref={inputRef} placeholder="Click button to focus me" />

      <button
        type="button"
        onClick={() => inputRef.current?.focus()}
        style={{ padding: 8, border: "1px solid #ccc", borderRadius: 8 }}
      >
        Focus the input
      </button>
    </div>
  );
}
