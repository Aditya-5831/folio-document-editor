import { ReactNode } from "react";

export const instant = false;

interface DocumentsLayoutProps {
  children: ReactNode;
}

const DocumentsLayout = ({ children }: DocumentsLayoutProps) => {
  return <div>{children}</div>;
};

export default DocumentsLayout;
