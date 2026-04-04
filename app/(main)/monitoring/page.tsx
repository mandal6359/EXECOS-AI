import { EmailDetail } from "@/components/agents/email-detail";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAgentRuns } from "@/db/queries";

import { getOrCreateUser } from "@/db/queries";
import { auth, currentUser } from "@clerk/nextjs/server";
import {
  AlertCircleIcon,
  FileTextIcon,
  ListTodoIcon,
  MailIcon,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { redirect } from "next/navigation";

type ProcessedEmail = {
  emailId: string;
  priority?: 'high' | 'medium' | 'low';
  tasksCreated?: number;
  draftCreated?: boolean;
  processedAt: Date;
  [key: string]: any;
};

export default async function MonitoringPage() {
  const { userId: clerkId } = await auth();
  if (!clerkId) {
    redirect("/sign-in");
  }
  
  let clerkUser = null;
  try {
    clerkUser = await currentUser();
  } catch (error) {
    console.error("Failed to fetch current user:", error);
    // Continue without user details, we have clerkId from auth()
  }
  
  const email = clerkUser?.emailAddresses[0].emailAddress ?? "";
  const name = clerkUser?.fullName ?? "";
  const user = await getOrCreateUser(clerkId, email, name);

  const runs = await getAgentRuns(user.id);

  const processedEmals: ProcessedEmail[] = [];
  for (const run of runs) {
    const log = run.actionsLog ?? [];
    for (const entry of log) {
      if (entry.emailId) {
        processedEmals.push({
          ...entry,
          processedAt: run.startedAt,
        } as ProcessedEmail);
      }
    }
  }

  const highPriority = processedEmals.filter(
    (email) => email.priority === "high",
  ).length;
  const totalTasks = processedEmals.reduce(
    (acc, email) => acc + (email.tasksCreated ?? 0),
    0,
  );
  const totalDrafts = processedEmals.filter(
    (email) => email.draftCreated,
  ).length;
  const totalProcessed = processedEmals.length;

  return (
    <div className="page-wrapper">
      <div>
        <h1 className="page-title">Monitoring</h1>
        <p className="page-description">
          Emails processed by your AI agent with Claude&rsquo;s analysis.
        </p>
      </div>
      <div className="stats-grid-4">
        <Card>
          <CardHeader className="stat-card-header">
            <CardTitle className="text-sm font-medium">Emails Processed</CardTitle>
            <MailIcon className="stat-icon" />
          </CardHeader>
          <CardContent>
            <div className="stat-value text-red-500">{totalProcessed}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="stat-card-header">
            <CardTitle className="text-sm font-medium">High Priority</CardTitle>
            <AlertCircleIcon className="stat-icon" />
          </CardHeader>
          <CardContent>
            <div className="stat-value text-red-500">{highPriority}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="stat-card-header">
            <CardTitle className="text-sm font-medium">Drafts Created</CardTitle>
            <FileTextIcon className="stat-icon" />
          </CardHeader>
          <CardContent>
            <div className="stat-value text-blue-500">{totalDrafts}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="stat-card-header">
            <CardTitle className="text-sm font-medium">Tasks Extracted</CardTitle>
            <ListTodoIcon className="stat-icon" />
          </CardHeader>
          <CardContent>
            <div className="stat-value text-green-500">{totalTasks}</div>
          </CardContent>
        </Card>
      </div>
      <div className="space-y-3">
        {processedEmals.map((email, idx) => (
          <EmailDetail key={`${email.emailId}-${idx}`} email={email} />
        ))}
      </div>
    </div>
  );
}