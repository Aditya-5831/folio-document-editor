import { Node, mergeAttributes } from "@tiptap/core";
import {
  NodeViewWrapper,
  NodeViewContent,
  ReactNodeViewRenderer,
} from "@tiptap/react";

function LetterView() {
  return (
    <NodeViewWrapper className="letter">
      <NodeViewContent className="letter__content" />
    </NodeViewWrapper>
  );
}

export const Letter = Node.create({
  name: "letter",

  group: "block",

  content: "block+",

  defining: true,

  parseHTML() {
    return [
      {
        tag: 'div[data-type="letter"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "letter",
        class: "letter",
      }),
      0,
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(LetterView);
  },
});
