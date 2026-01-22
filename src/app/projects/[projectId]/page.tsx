import Link from "next/link";
import IssueForm from "@/components/IssueForm";
import { listIssues } from "@/lib/store";

export default async function ProjectPage({
  params,
}: {
  params: { projectId: string };
}) {
  const issues = await listIssues(params.projectId);

  return (
    <main className="p-6 space-y-6">
      <h1 className="text-xl font-semibold">Issues</h1>
      <IssueForm projectId={params.projectId} />

      <ul className="space-y-2">
        {issues.map((i) => (
          <li key={i.id} className="border rounded p-3">
            <div className="flex justify-between">
              <Link className="underline" href={`/issues/${i.id}`}>
                {i.title}
              </Link>
              <span>{i.status}</span>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
