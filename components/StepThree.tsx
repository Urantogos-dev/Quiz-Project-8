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
  };

  const handleNextQuestion = () => {
    if (selectedOption === null) {
      alert("Ямар нэг хариулт сонгоно уу!");
      return;
    }

    const updatedAnswers = [...userAnswers, selectedOption];
    setUserAnswers(updatedAnswers);
    setSelectedOption(null);

    if (currentIndex + 1 < quiz.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const calculateScore = () => {
    return userAnswers.reduce((score, ans, idx) => {
      return ans === parseInt(quiz[idx].answer, 10) ? score + 1 : score;
    }, 0);
  };

  if (!isFinished && currentQuestion) {
    const progressPercent = Math.round(
      ((currentIndex + 1) / quiz.length) * 100,
    );

    return (
      <div className="w-full max-w-2xl mx-auto my-6 flex flex-col p-6 gap-5 bg-white rounded-xl border border-slate-200/80 shadow-sm">
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-400">
            <span>
              Асуулт {currentIndex + 1} / {quiz.length}
            </span>
            <span>{progressPercent}%</span>
          </div>
          <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
            <div
              className="bg-indigo-600 h-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 my-1">
          <h2 className="font-semibold text-base text-slate-800 leading-snug">
            <span className="text-indigo-600 mr-1.5">{currentIndex + 1}.</span>
            {currentQuestion.question}
          </h2>

          <div className="flex flex-col gap-2">
            {currentQuestion.options.map((opt, optIdx) => {
              const isSelected = selectedOption === optIdx;
              const optionLetters = ["A", "B", "C", "D", "E", "F"];

              return (
                <div
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`flex items-center gap-3 py-2.5 px-3.5 rounded-lg border text-sm transition-all cursor-pointer ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50/40 text-indigo-950 font-medium"
                      : "border-slate-200/70 bg-white hover:border-slate-300 hover:bg-slate-50/50 text-slate-700"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded text-[11px] font-bold flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {optionLetters[optIdx] || optIdx + 1}
                  </span>
                  <span className="leading-snug">{opt}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-100">
          <Button
            onClick={handleNextQuestion}
            disabled={selectedOption === null}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-5 py-2 text-xs rounded-lg font-medium transition-all shadow-sm"
          >
            {currentIndex + 1 === quiz.length
              ? "Дуусгах & Дүн харах"
              : "Дараагийн асуулт ➔"}
          </Button>
        </div>
      </div>
    );
  }

  const score = calculateScore();

  return (
    <div className="w-full max-w-2xl mx-auto my-6 flex flex-col p-6 gap-6 bg-white rounded-xl border border-slate-200/80 shadow-sm">
      <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-lg text-center flex flex-col items-center gap-1.5">
        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
          Тестийн Үр Дүн
        </span>

        <p className="text-sm text-slate-700">
          Та нийт{" "}
          <span className="font-semibold text-slate-900">{quiz.length}</span>{" "}
          асуултаас{" "}
          <span className="font-bold text-emerald-600 text-base">{score}</span>{" "}
          дээр нь зөв хариуллаа.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="font-semibold text-xs text-slate-400 uppercase tracking-wider">
          Дэлгэрэнгүй хариултууд
        </h3>

        <div className="flex flex-col gap-2.5">
          {quiz.map((q, idx) => {
            const userAns = userAnswers[idx];
            const correctAns = parseInt(q.answer, 10);
            const isCorrect = userAns === correctAns;

            return (
              <div
                key={idx}
                className={`p-3.5 rounded-lg border flex flex-col gap-2 transition-all ${
                  isCorrect
                    ? "border-emerald-200/60 bg-emerald-50/20"
                    : "border-rose-200/60 bg-rose-50/20"
                }`}
              >
                <div className="flex justify-between items-start gap-3">
                  <h4 className="font-medium text-slate-800 text-xs leading-relaxed">
                    <span className="text-slate-400 font-normal mr-1">
                      {idx + 1}.
                    </span>
                    {q.question}
                  </h4>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-bold shrink-0 ${
                      isCorrect
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {isCorrect ? "Зөв" : "Буруу"}
                  </span>
                </div>

                <div className="flex flex-col gap-0.5 text-[11px]">
                  <p className="text-slate-500 flex items-center gap-1">
                    <span>Таны сонголт:</span>
                    <span
                      className={`font-semibold ${
                        isCorrect ? "text-emerald-700" : "text-rose-600"
                      }`}
                    >
                      {q.options[userAns] || "Сонгоогүй"}
                    </span>
                  </p>
                  {!isCorrect && (
                    <p className="text-slate-500 flex items-center gap-1">
                      <span>Зөв хариулт:</span>
                      <span className="font-semibold text-emerald-700">
                        {q.options[correctAns]}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between items-center pt-3 border-t border-slate-100">
        <Button
          onClick={() => {
            setCurrentIndex(0);
            setUserAnswers([]);
            setIsFinished(false);
            setSelectedOption(null);
          }}
          variant="outline"
          className="border-slate-200 text-slate-600 text-xs rounded-lg px-4 py-2 font-medium"
        >
          Дахин өгөх 🔄
        </Button>

        <Button
          onClick={onResetAll}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded-lg px-5 py-2 font-medium shadow-sm"
        >
          Шинээр эхлүүлэх ➕
        </Button>
      </div>
    </div>
  );
};
