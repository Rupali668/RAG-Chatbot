"use client";

import Welcome from "./Welcome";
import SuggestionGrid from "./SuggestionGrid";

interface EmptyStateProps {
  username: string;
  onSuggestionClick: (question: string) => void;
}

export default function EmptyState({
  username,
  onSuggestionClick,
}: EmptyStateProps) {
  return (
    <>
      <Welcome name={username} />

      <SuggestionGrid
        onQuestionClick={onSuggestionClick}
      />
    </>
  );
}