"use client";

import dynamic from "next/dynamic";
import { FullscreenLoader } from "@/components/fullscreen-loader";

const Editor = dynamic(() => import("./editor").then((mod) => mod.Editor), {
  ssr: false,
  loading: () => <FullscreenLoader label="Loading editor..." />,
});

interface EditorWrapperProps {
  initialContent: string | undefined;
}

const EditorWrapper = ({ initialContent }: EditorWrapperProps) => {
  return <Editor initialContent={initialContent} />;
};

export default EditorWrapper;
