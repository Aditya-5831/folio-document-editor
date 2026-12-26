"use client";

import { TaskItem, TaskList } from "@tiptap/extension-list";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TableKit } from "@tiptap/extension-table";
import Image from "@tiptap/extension-image";
import { ImageResize } from "tiptap-extension-resize-image";
import { useEditorStore } from "@/store/use-editor-store";
import {
  FontFamily,
  TextStyle,
  Color,
  FontSize,
  LineHeight,
} from "@tiptap/extension-text-style";
import { Highlight } from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import { Ruler } from "./ruler";
import { useLiveblocksExtension } from "@liveblocks/react-tiptap";
import { Threads } from "./threads";
import { useStorage } from "@liveblocks/react";
import { SoftwareProposalCover } from "@/components/editor/extentions/software-proposal-cover";
import { ProjectProposalCover } from "@/components/editor/extentions/project-proposal-cover";
import { BusinessLetterCover } from "@/components/editor/extentions/business-letter-cover";
import { ResumeTemplateCover } from "@/components/editor/extentions/resume-template-cover";
import { CoverLetter } from "@/components/editor/extentions/cover-letter";
import { Letter } from "@/components/editor/extentions/letter";
import { LEFT_MARGIN_DEFALUT, RIGHT_MARGIN_DEFALUT } from "@/constants/margins";

interface EditorProps {
  initialContent?: string | undefined;
}

export const Editor = ({ initialContent }: EditorProps) => {
  const leftMargin =
    useStorage((root) => root.leftMargin) ?? LEFT_MARGIN_DEFALUT;
  const rightMargin =
    useStorage((root) => root.rightMargin) ?? RIGHT_MARGIN_DEFALUT;

  const liveblocks = useLiveblocksExtension({
    initialContent,
    offlineSupport_experimental: true,
  });
  const { setEditor } = useEditorStore();

  const editor = useEditor({
    onCreate({ editor }) {
      setEditor(editor);
    },
    onDestroy() {
      setEditor(null);
    },
    onUpdate({ editor }) {
      setEditor(editor);
    },
    onSelectionUpdate({ editor }) {
      setEditor(editor);
    },
    onTransaction({ editor }) {
      setEditor(editor);
    },
    onBlur({ editor }) {
      setEditor(editor);
    },
    onContentError({ editor }) {
      setEditor(editor);
    },

    editorProps: {
      attributes: {
        style: `padding-left: ${leftMargin}px; padding-right: ${rightMargin}px`,
        class:
          "focus:outline-none print:border-0 bg-white border border-[#C7C7C7] flex flex-col min-h-[1054px] w-204 pt-10 pr-14 pb-10 cursor-text",
      },
    },
    extensions: [
      liveblocks,
      StarterKit.configure({
        undoRedo: false,
        link: {
          autolink: true,
          openOnClick: false,
          defaultProtocol: "https",
        },
      }),
      SoftwareProposalCover,
      ProjectProposalCover,
      BusinessLetterCover,
      ResumeTemplateCover,
      CoverLetter,
      Letter,
      FontFamily,
      FontSize,
      LineHeight,
      Highlight.configure({ multicolor: true }),
      Color,
      TextStyle,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      TaskItem.configure({ nested: true }),
      TaskList,
      TableKit,
      Image,
      ImageResize,
    ],

    immediatelyRender: false,
  });

  if (!editor) {
    return null;
  }

  return (
    <div className="size-full overflow-x-auto bg-[#F9FBFD] px-4 print:p-0 print:bg-white print:overflow-visible">
      <Ruler />
      <div className="min-w-max flex justify-center w-204 py-4 print:py-0 mx-auto print:w-full print:min-w-0">
        <EditorContent editor={editor} />
        <Threads editor={editor} />
      </div>
    </div>
  );
};
