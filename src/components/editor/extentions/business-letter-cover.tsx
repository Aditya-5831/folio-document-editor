import { Node, mergeAttributes } from "@tiptap/core";
import {
  NodeViewWrapper,
  NodeViewContent,
  ReactNodeViewRenderer,
} from "@tiptap/react";

function BusinessLetterCoverView() {
  return (
    <NodeViewWrapper className="business-letter-cover">
      <div className="business-letter-cover__decoration">
        <div className="business-letter-cover__contact-icon" />
        <div className="business-letter-cover__contact-icon" />
        <div className="business-letter-cover__contact-icon" />
        <div className="business-letter-cover__contact-icon" />
      </div>

      <NodeViewContent className="business-letter-cover__content" />
    </NodeViewWrapper>
  );
}

export const BusinessLetterCover = Node.create({
  name: "businessLetterCover",

  group: "block",

  content: "block+",

  defining: true,

  parseHTML() {
    return [
      {
        tag: 'div[data-type="business-letter-cover"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "business-letter-cover",
        class: "business-letter-cover",
      }),
      0,
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(BusinessLetterCoverView);
  },
});
