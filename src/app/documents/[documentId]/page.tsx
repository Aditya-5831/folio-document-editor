import { Id } from "../../../../convex/_generated/dataModel";
import { Document } from "./document";
import { auth } from "@clerk/nextjs/server";
import { preloadQuery } from "convex/nextjs";
import { api } from "../../../../convex/_generated/api";

export const instant = false;

interface DocumentIdParams {
  params: Promise<{ documentId: Id<"documents"> }>;
}

const DocumentId = async ({ params }: DocumentIdParams) => {
  const { documentId } = await params;

  return <Document documentId={documentId} />;
};

export default DocumentId;
