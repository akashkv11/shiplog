import { use } from "react";
import { UserContext } from "@/app/lesson-6/page";

export default function Viewer({ showUser }: { showUser: boolean }) {
  if (!showUser) {
    return <p>showUser=false → we do NOT read context</p>;
  }

  // ✅ React 19: context read via use(Context), and this can be conditional
  const user = use(UserContext);

  return <p>showUser=true → Hello, {user?.name}</p>;
}
