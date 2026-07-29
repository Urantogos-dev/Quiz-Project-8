"use client";

import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

interface StepOneProps {
  title: string;
  setTitle: (value: string) => void;
  content: string;
  setContent: (value: string) => void;
  onGenerate: () => void;
  loading: boolean;
}

export const StepOne = ({
  title,
  setTitle,
  content,
  setContent,
  onGenerate,
  loading,
}: StepOneProps) => {
  return (
    <div>
      <p className="text-sm text-gray-400">
        Paste your article below to generate a summary using Google AI.
      </p>

      <div className="mt-4">
        <h1 className="font-medium text-gray-400">Article Title</h1>
        <Textarea
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a title for your article..."
        />
      </div>

      <div className="mt-4">
        <h1 className="font-medium text-gray-400">Article Content</h1>
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="h-[120px]"
          placeholder="Paste your article content here..."
        />
      </div>

      <div className="flex justify-end w-full mt-4">
        <Button onClick={onGenerate} disabled={loading} className="w-[160px]">
          {loading ? "Generating..." : "Generate Summary"}
        </Button>
      </div>
    </div>
  );
};
