"use client";

import { useActionState, useOptimistic } from "react";
import { addMessageAction } from "@/app/actions/lesson4";

type Msg = {
  id: string;
  text: string;
  createdAt: number;
  pending?: boolean;
  failed?: boolean;
};
type OptimisticEvent =
  | { type: "add"; msg: Msg }
  | { type: "fail"; tempId: string };

export default function Lesson4Form({
  initialMessages,
}: {
  initialMessages: Msg[];
}) {
  const [optimisticMessages, dispatch] = useOptimistic(
    initialMessages,
    (state: Msg[], event: OptimisticEvent) => {
      if (event.type === "add") return [...state, event.msg];

      if (event.type === "fail") {
        return state.map((m) =>
          m.id === event.tempId ? { ...m, pending: false, failed: true } : m,
        );
      }

      return state;
    },
  );

  const [state, formAction] = useActionState(
    async (prev: any, fd: FormData) => {
      const text = String(fd.get("text") ?? "").trim();
      if (!text) return addMessageAction(prev, fd);

      const tempId = `tmp_${Date.now()}`;

      // 1) Optimistic insert immediately
      dispatch({
        type: "add",
        msg: { id: tempId, text, createdAt: Date.now(), pending: true },
      });

      // 2) Call the server
      const result = await addMessageAction(prev, fd);

      // 3) If server fails, mark that optimistic item as failed
      if (result?.error) {
        dispatch({ type: "fail", tempId });
      }

      // On success, we rely on revalidatePath("/lesson-4") to refresh from server
      return result;
    },
    null,
  );

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 520 }}>
      <ul style={{ display: "grid", gap: 8 }}>
        {optimisticMessages.map((m) => (
          <li
            key={m.id}
            style={{
              border: "1px solid #ccc",
              padding: 8,
              borderRadius: 8,
              opacity: m.pending ? 0.7 : 1,
            }}
          >
            {m.text}{" "}
            {m.pending ? (
              <em>(sending…)</em>
            ) : m.failed ? (
              <strong>(failed)</strong>
            ) : null}
          </li>
        ))}
      </ul>

      <form action={formAction} style={{ display: "flex", gap: 8 }}>
        <input
          name="text"
          placeholder='Try typing "fail"…'
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Send</button>
      </form>

      {state?.error ? <p>{state.error}</p> : null}
    </div>
  );
}
