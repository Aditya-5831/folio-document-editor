"use client";

import { buttonVariants } from "@/components/ui/button";
import { Id } from "../../../convex/_generated/dataModel";
import {
  ExternalLinkIcon,
  FilePenIcon,
  MoreVertical,
  TrashIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { RemoveDialog } from "@/components/remove-dialog";
import { useState } from "react";
import { RenameDialog } from "@/components/rename-dialog";

interface DocumentMenuProps {
  documentId: Id<"documents">;
  title: string;
  onNewTab: (id: Id<"documents">) => void;
}

export const DocumentMenu = ({
  documentId,
  title,
  onNewTab,
}: DocumentMenuProps) => {
  const [openRemoveDialog, setOpenRemoveDialog] = useState(false);
  const [openRenameDialog, setOpenRenameDialog] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          className={buttonVariants({
            variant: "ghost",
            size: "icon",
            className: "rounded-full",
          })}
          onClick={(e) => e.stopPropagation()}
        >
          <MoreVertical className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent onClick={(e) => e.stopPropagation()}>
          <DropdownMenuItem
            onClick={() => setOpenRemoveDialog(true)}
            className="w-40"
          >
            <TrashIcon className="size-4 mr-2" />
            Remove
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setOpenRenameDialog(true)}
            className="w-40"
          >
            <FilePenIcon className="size-4 mr-2" />
            Rename
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              onNewTab(documentId);
            }}
          >
            <ExternalLinkIcon className="size-4 mr-2" />
            Open in a new tab
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <RenameDialog
        open={openRenameDialog}
        onOpenChange={setOpenRenameDialog}
        documentId={documentId}
        initialTitle={title}
      />
      <RemoveDialog
        open={openRemoveDialog}
        onOpenChange={setOpenRemoveDialog}
        documentId={documentId}
      />
    </>
  );
};
