import { Node, mergeAttributes } from "@tiptap/core";
import {
  NodeViewWrapper,
  NodeViewContent,
  ReactNodeViewRenderer,
} from "@tiptap/react";

function ResumeTemplateCoverView() {
  return (
    <NodeViewWrapper className="resume-template-cover">
      <NodeViewContent className="resume-template-cover__content" />
    </NodeViewWrapper>
  );
}

export const ResumeTemplateCover = Node.create({
  name: "resume-template-cover",

  group: "block",

  content: "block+",

  defining: true,

  parseHTML() {
    return [
      {
        tag: 'div[data-type="resume-template-cover"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "resume",
        class: "resume-template-cover",
      }),
      0,
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(ResumeTemplateCoverView);
  },
});
