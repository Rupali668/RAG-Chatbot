"use client";

import SuggestionCard from "./SuggestionCard";

interface Props {
  onQuestionClick: (question: string) => void;
}

export default function SuggestionGrid({
  onQuestionClick,
}: Props) {
  return (
    <div className="mt-8">

      <h2 className="mb-5 text-sm font-medium text-gray-400">
        Suggested Questions
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <SuggestionCard
          title="What are the key principles of leadership according to Chanakya?"
          onClick={() =>
            onQuestionClick(
              "What are the key principles of leadership according to Chanakya?"
            )
          }
        />

        <SuggestionCard
          title="How can I improve my decision making skills?"
          onClick={() =>
            onQuestionClick(
              "How can I improve my decision making skills?"
            )
          }
        />

        <SuggestionCard
          title="What is Chanakya's view on success and failure?"
          onClick={() =>
            onQuestionClick(
              "What is Chanakya's view on success and failure?"
            )
          }
        />

        <SuggestionCard
          title="How to deal with enemies and competition?"
          onClick={() =>
            onQuestionClick(
              "How to deal with enemies and competition?"
            )
          }
        />

      </div>

    </div>
  );
}