"use client";

import { useState } from "react";
import { StepOne } from "./StepOne";
import { StepTwo } from "./StepTwo";
import { StepThree, QuizItem } from "./StepThree";

export const Dashboard = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState<QuizItem[]>([]);

  const handleResetAll = () => {
    setTitle("");
    setContent("");
    setSummary("");
    setQuiz([]);
  };
  const SummaryGenerate = async () => {
    if (!title || !content) return alert("Please fill all fields");
    setLoading(true);

    try {
      await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      const res = await fetch("/api/genrate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      const data = await res.json();
      setSummary(data.summary || "");
      setQuiz([]);
    } catch (error) {
      console.error(error);
      alert("Failed to generate summary");
    } finally {
      setLoading(false);
    }
  };

  const QuizGenerate = async () => {
    if (!summary) return alert("No summary available");
    setLoading(true);

    try {
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ summary }),
      });

      const data = await res.json();

      if (data && Array.isArray(data.quiz)) {
        setQuiz(data.quiz);
      } else {
        console.error("Invalid quiz data format:", data);
        alert("Quiz format was invalid. Please try again.");
        setQuiz([]);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to generate quiz");
      setQuiz([]);
    } finally {
      setLoading(false);
    }
  };

  const quizLength = quiz?.length || 0;

  return (
    <div className="flex justify-center py-10 w-[856px] bg-white p-5 border rounded-lg shadow-2xl">
      <div className="w-[800px] flex flex-col gap-4">
        <h1 className="text-2xl font-semibold">✨ Article Quiz Generator</h1>

        {!summary && quizLength === 0 && (
          <StepOne
            title={title}
            setTitle={setTitle}
            content={content}
            setContent={setContent}
            onGenerate={SummaryGenerate}
            loading={loading}
          />
        )}

        {summary && quizLength === 0 && (
          <StepTwo
            title={title}
            summary={summary}
            onReset={() => setSummary("")}
            onGenerateQuiz={QuizGenerate}
            loading={loading}
          />
        )}

        {quizLength > 0 && (
          <StepThree quiz={quiz} onResetAll={handleResetAll} />
        )}
      </div>
    </div>
  );
};
