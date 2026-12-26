import { Node, mergeAttributes } from "@tiptap/core";
import {
  ReactNodeViewRenderer,
  NodeViewWrapper,
  NodeViewContent,
} from "@tiptap/react";

function ProjectProposalCoverView() {
  return (
    <NodeViewWrapper className="project-proposal-cover">
      <div className="project-proposal-cover__art">
        <svg
          viewBox="0 0 400 250"
          width="400"
          height="250"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g transform="translate(50, 30) scale(0.7)">
            <path d="M0 0 L450 0 L450 250 L0 250 Z" fill="#80CBC4" />
            <path
              d="M0 50 L200 50 L350 200 L0 200 Z"
              fill="#E8C59C"
              transform="rotate(-10)"
            />
            <path
              d="M100 100 L450 100 L450 250 L100 250 Z"
              fill="#4DB6AC"
              transform="rotate(-10)"
            />
            <path
              d="M-50 150 L100 150 L100 200 L-50 200 Z"
              fill="#FF5722"
              transform="rotate(-10)"
            />
            <path
              d="M350 180 L450 180 L450 230 L350 230 Z"
              fill="#5D4037"
              transform="rotate(-10)"
            />
          </g>
        </svg>
      </div>

      <div className="project-proposal-cover__content">
        <NodeViewContent />
      </div>
    </NodeViewWrapper>
  );
}

export const ProjectProposalCover = Node.create({
  name: "projectProposal",

  group: "block",

  content: "block+",

  defining: true,

  parseHTML() {
    return [
      {
        tag: 'div[data-type="project-proposal-cover"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "project-proposal-cover",
        class: "project-proposal-cover",
      }),
      0,
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(ProjectProposalCoverView);
  },
});
