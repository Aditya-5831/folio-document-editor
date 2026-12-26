"use client";

import { usePaginatedQuery } from "convex/react";
import { DocumentsTable } from "./documents-table";
import { api } from "../../../convex/_generated/api";
import { useSearchParam } from "@/hooks/use-search-param";

export const HomeDocuments = () => {
  const [search] = useSearchParam();

  const { results, loadMore, status } = usePaginatedQuery(
    api.documents.get,
    { search },
    { initialNumItems: 5 },
  );
  return (
    <DocumentsTable documents={results} loadMore={loadMore} status={status} />
  );
};
