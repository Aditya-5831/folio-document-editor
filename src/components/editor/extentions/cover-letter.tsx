import { Node, mergeAttributes } from "@tiptap/core";
import {
  NodeViewWrapper,
  NodeViewContent,
  ReactNodeViewRenderer,
} from "@tiptap/react";

function CoverLetterView() {
  return (
    <NodeViewWrapper className="cover-letter">
      <NodeViewContent className="cover-letter__content" />
    </NodeViewWrapper>
  );
}

export const CoverLetter = Node.create({
  name: "coverLetter",

  group: "block",

  content: "block+",

  defining: true,

  parseHTML() {
    return [
      {
        tag: 'div[data-type="cover-letter"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "cover-letter",
        class: "cover-letter",
      }),
      0,
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(CoverLetterView);
  },
});
