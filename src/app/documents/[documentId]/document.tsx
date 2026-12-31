"use client";

import { Toolbar } from "./toolbar";
import { Navbar } from "./navbar";
import { Room } from "./room";
import { api } from "../../../../convex/_generated/api";
import { useQuery } from "convex/react";
import { Editor } from "./editor";
import { Id } from "../../../../convex/_generated/dataModel";
import { FullscreenLoader } from "@/components/fullscreen-loader";

interface DocumentProps {
  documentId: Id<"documents">;
}

export const Document = ({ documentId }: DocumentProps) => {
  console.log("docID", documentId);

  const document = useQuery(api.documents.getById, {
    id: documentId,
  });

  if (!document) {
    return <FullscreenLoader label="Documents loading..." />;
  }

  return (
    <Room>
      <div className="min-h-screen bg-[#FAFBFD]">
        <div className="flex flex-col px-4 pt-2 gap-y-2 fixed top-0 left-0 right-0 z-10 bg-[#FAFBFD] print:hidden">
          <Navbar data={document} />
          <Toolbar />
        </div>
        <div className="pt-28.5 print:pt-0">
          <Editor initialContent={document.initialContent} />
        </div>
      </div>
    </Room>
  );
};
