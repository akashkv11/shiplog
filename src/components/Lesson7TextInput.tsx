import React from "react";

export default function TextInput({
  ref,
  placeholder,
}: {
  ref: React.RefObject<HTMLInputElement | null>;
  placeholder?: string;
}) {
  return (
    <input
      ref={ref}
      placeholder={placeholder}
      style={{ padding: 8, border: "1px solid #ccc", borderRadius: 8 }}
    />
  );
}
