// import getSession from "../auth/auth";
// import { Board, Column } from "../models";

// export async function deleteColumn(columnId: string) {
//   const session = await getSession();
//   if (!session?.user) {
//     return { error: "Unauthorized" };
//   }

//   await Board.findByIdAndUpdate(
//     { "columns._id": columnId, userId: session.user.id },
//     { $pull: { columns: { _id: columnId } } },
//   );

//   await Column.findByIdAndDelete({
//     _id: columnId,
//     userId: session.user.id,
//   });
// }

"use server";

import connectDB from "../db";
import getSession from "../auth/auth";
import { Board, Column, JobApplication } from "../models";
import { revalidatePath } from "next/cache";

export async function deleteColumn(columnId: string) {
  const session = await getSession();
  if (!session?.user) {
    return { error: "Unauthorized" };
  }

  await connectDB();

  // Remove the column reference from the board
  await Board.findOneAndUpdate(
    { columns: columnId, userId: session.user.id },
    { $pull: { columns: columnId } },
  );

  // Delete all job applications in this column
  await JobApplication.deleteMany({ columnId: columnId });

  // Delete the column itself
  await Column.findOneAndDelete({
    _id: columnId,
  });

  revalidatePath("/dashboard");

  return { success: true };
}
