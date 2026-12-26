import { Node, mergeAttributes } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import { NodeViewWrapper, NodeViewContent } from "@tiptap/react";

function SoftwareProposalCoverView() {
  return (
    <NodeViewWrapper className="proposal-cover">
      <div className="software-proposal-cover__corner">
        <div className="corner" />
      </div>

      <div className="software-proposal-cover__title">
        <NodeViewContent />
      </div>
    </NodeViewWrapper>
  );
}

export const SoftwareProposalCover = Node.create({
  name: "SoftwareproposalCover",

  group: "block",

  content: "block+",

  defining: true,

  parseHTML() {
    return [
      {
        tag: 'div[data-type="software-proposal-cover"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "software-proposal-cover",
        class: "software-proposal-cover",
      }),
      0,
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(SoftwareProposalCoverView);
  },
});
