"use client";

import { Button } from "./ui/button";

interface StepTwoProps {
  title: string;
  summary: string;
  onReset: () => void;
  onGenerateQuiz: () => void;
  loading: boolean;
}

export const StepTwo = ({
  title,
  summary,
  onReset,
  onGenerateQuiz,
  loading,
}: StepTwoProps) => {
  return (
    <div className="p-4">
      <h2 className="font-semibold text-gray-700 mb-2">
        📖 Summarized content
      </h2>
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <p className="text-gray-800">{summary}</p>

      <div className="flex gap-2 mt-4">
        <Button onClick={onReset} variant="outline">
          Generate Again
        </Button>
        <Button
          onClick={onGenerateQuiz}
          disabled={loading}
          className="bg-blue-600 text-white"
        >
          {loading ? "Generating..." : "Create Quiz from Summary"}
        </Button>
      </div>
    </div>
  );
};
