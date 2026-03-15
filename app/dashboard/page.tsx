import KanbanBoard from "@/components/kanban-board";
import getSession from "@/lib/auth/auth";
import connectDB from "@/lib/db";
import { Board } from "@/lib/models";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function getBoard(userId: string) {
  await connectDB();
  const boardDoc = await Board.findOne({
    userId: userId,
    name: "Job Hunt",
  }).populate({
    path: "columns",
    populate: {
      path: "jobApplications",
    },
  });
  if (!boardDoc) return null;
  return JSON.parse(JSON.stringify(boardDoc));
}

async function DashboardContent() {
  const session = await getSession();
  if (!session?.user) {
    redirect("/sign-in");
  }

  const board = await getBoard(session.user.id);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="border-b bg-white">
        <div className="container mx-auto px-6 py-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {board?.name || "My Board"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage and track your job applications
          </p>
        </div>
      </div>
      <div className="container mx-auto p-6">
        <KanbanBoard board={board} userId={session.user.id} />
      </div>
    </div>
  );
}

export default async function Dashboard() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen text-muted-foreground">
          Loading dashboard...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
