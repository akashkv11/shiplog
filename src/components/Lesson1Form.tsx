"use client";

import { useActionState } from "react";
import Lesson1Submit from "./Lesson1Submit";
import { incrementAction } from "@/app/lesson-1/action";

export default function Lesson1Form() {
  const [state, formAction] = useActionState(incrementAction, null);

  return (
    <div>
      <form action={formAction}>
        <Lesson1Submit />
      </form>
      {state?.error ? <p style={{ marginTop: 8 }}>{state.error}</p> : null}
    </div>
  );
}
