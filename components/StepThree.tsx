"use client";

import { useState } from "react";
import { Button } from "./ui/button";

export interface QuizItem {
  question: string;
  options: string[];
  answer: string;
}

interface StepThreeProps {
  quiz: QuizItem[];
  articleId?: string;
  onResetAll?: () => void;
}

export const StepThree = ({ quiz, articleId, onResetAll }: StepThreeProps) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);

  const currentQuestion = quiz[currentIndex];

  const handleSelectOption = (optIdx: number) => {
    setSelectedOption(optIdx);
    console.log(
      `[Алхам ${currentIndex + 1}] Сонгосон вариант: Option ${optIdx + 1} ("${currentQuestion.options[optIdx]}")`,
    );
  };

  const handleNextQuestion = () => {
    if (selectedOption === null) {
      alert("Ямар нэг хариулт сонгоно уу!");
      return;
    }

    const correctAnswerIdx = parseInt(currentQuestion.answer, 10);
    const isCorrect = selectedOption === correctAnswerIdx;

    console.log(`--- [Асуулт ${currentIndex + 1} Шалгалт] ---`);
    console.log(`Асуулт: "${currentQuestion.question}"`);
    console.log(
      `Хэрэглэгчийн хариулт: Index ${selectedOption} (${currentQuestion.options[selectedOption]})`,
    );
    console.log(
      `Зөв хариулт: Index ${correctAnswerIdx} (${currentQuestion.options[correctAnswerIdx]})`,
    );
    console.log(`Үр дүн: ${isCorrect ? "✅ ЗӨВ" : "❌ БУРУУ"}`);

    const updatedAnswers = [...userAnswers, selectedOption];
    setUserAnswers(updatedAnswers);
    setSelectedOption(null);

    if (currentIndex + 1 < quiz.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      console.log("=== ТЕСТ ДУУСЛАА ===");
      console.log("Нийт цуглуулсан хариултууд:", updatedAnswers);
      setIsFinished(true);
    }
  };

  const handleSaveQuiz = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/quiz/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quiz, articleId, userAnswers }),
      });

      if (res.ok) {
        alert("Quiz saved successfully to database!");
      } else {
        alert("Failed to save quiz.");
      }
    } catch (error) {
      console.error(error);
      alert("Error while saving quiz.");
    } finally {
      setSaving(false);
    }
  };

  const calculateScore = () => {
    return userAnswers.reduce((score, ans, idx) => {
      return ans === parseInt(quiz[idx].answer, 10) ? score + 1 : score;
    }, 0);
  };

  if (!isFinished && currentQuestion) {
    return (
      <div className="w-full flex flex-col p-4  gap-6">
        <div className="flex justify-between items-center text-sm text-gray-500 font-semibold">
          <span>
            Асуулт {currentIndex + 1} / {quiz.length}
          </span>
          <span>
            Прогресс: {Math.round(((currentIndex + 1) / quiz.length) * 100)}%
          </span>
        </div>

        <div className="border p-5 rounded-md flex flex-col gap-4 bg-gray-50">
          <h2 className="font-semibold text-lg text-gray-800">
            {currentIndex + 1}. {currentQuestion.question}
          </h2>

          <div className="flex flex-col gap-2">
            {currentQuestion.options.map((opt, optIdx) => {
              const isSelected = selectedOption === optIdx;
              return (
                <div
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`border p-3 rounded cursor-pointer transition ${
                    isSelected
                      ? "bg-blue-500 text-white border-blue-600 font-medium"
                      : "bg-white hover:bg-blue-50 border-gray-200"
                  }`}
                >
                  {opt}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            onClick={handleNextQuestion}
            disabled={selectedOption === null}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6"
          >
            {currentIndex + 1 === quiz.length
              ? "Дуусгах & Нийт дүн харах"
              : "Дараагийн асуулт ➔"}
          </Button>
        </div>
      </div>
    );
  }
  const score = calculateScore();

  return (
    <div className="w-full flex flex-col p-4 gap-6">
      {/* Онооны самбар */}
      <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl text-center flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-blue-900">Тест дууслаа!</h2>
        <p className="text-lg text-gray-700">
          Та <span className="font-bold text-blue-600">{quiz.length}</span>{" "}
          асуултаас <span className="font-bold text-green-600">{score}</span>{" "}
          дээр нь зөв хариуллаа.
        </p>
      </div>

      <h3 className="font-bold text-xl text-gray-800">
        Дэлгэрэнгүй хариултууд:
      </h3>

      <div className="flex flex-col gap-4">
        {quiz.map((q, idx) => {
          const userAns = userAnswers[idx];
          const correctAns = parseInt(q.answer, 10);
          const isCorrect = userAns === correctAns;

          return (
            <div
              key={idx}
              className={`border p-4 rounded-lg flex flex-col gap-3 ${
                isCorrect
                  ? "border-green-300 bg-green-50/30"
                  : "border-red-300 bg-red-50/30"
              }`}
            >
              <div className="flex justify-between items-start">
                <h4 className="font-semibold text-gray-900">
                  {idx + 1}. {q.question}
                </h4>
                <span
                  className={`text-xs px-2 py-1 rounded font-bold ${
                    isCorrect
                      ? "bg-green-200 text-green-800"
                      : "bg-red-200 text-red-800"
                  }`}
                >
                  {isCorrect ? "Зөв" : "Буруу"}
                </span>
              </div>

              <div className="flex flex-col gap-1 text-sm">
                <p className="text-gray-700">
                  Таны сонголт:{" "}
                  <span
                    className={
                      isCorrect
                        ? "font-bold text-green-700"
                        : "font-bold text-red-600"
                    }
                  >
                    {q.options[userAns] || "Сонгоогүй"}
                  </span>
                </p>
                {!isCorrect && (
                  <p className="text-gray-700">
                    Зөв хариулт:{" "}
                    <span className="font-bold text-green-700">
                      {q.options[correctAns]}
                    </span>
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between items-center mt-4">
        <Button
          onClick={() => {
            setCurrentIndex(0);
            setUserAnswers([]);
            setIsFinished(false);
            setSelectedOption(null);
          }}
          variant="outline"
        >
          Дахин өгөх 🔄
        </Button>

        <Button
          onClick={onResetAll}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          Шинээр эхлүүлэх ➕
        </Button>
      </div>
    </div>
  );
};
