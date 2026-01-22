"use client";

import { useFormStatus } from "react-dom";

export default function Lesson1Submit() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Incrementing…" : "+1"}
    </button>
  );
}
