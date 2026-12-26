import { Suspense } from "react";
import { FullscreenLoader } from "@/components/fullscreen-loader";
import { Id } from "../../../../convex/_generated/dataModel";
import { Document } from "./document";
import { auth } from "@clerk/nextjs/server";
import { preloadQuery } from "convex/nextjs";
import { api } from "../../../../convex/_generated/api";
import { connection } from "next/server";

export const instant = false;

interface DocumentIdParams {
  params: Promise<{ documentId: Id<"documents"> }>;
}

const DocumentId = async ({ params }: DocumentIdParams) => {
  await connection();

  const { documentId } = await params;

  const { getToken } = await auth();
  const token = await getToken();

  if (!token) {
    throw new Error("Unauthorized");
  }

  const preloadedDocument = await preloadQuery(
    api.documents.getById,
    {
      id: documentId,
    },
    { token },
  );

  return (
    <Suspense fallback={<FullscreenLoader label="Loading editor..." />}>
      <Document preloadedDocument={preloadedDocument} />
    </Suspense>
  );
};

export default DocumentId;
