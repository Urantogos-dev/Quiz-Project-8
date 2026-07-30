"use client";

import { useEffect } from "react";
import { useUser, SignedOut, SignInButton, SignUpButton } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Lottie from "lottie-react";
import quizAnimation from "@/public/quiz-animation.json";

export default function LoginPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && user) {
      router.push("/");
    }
  }, [isLoaded, user, router]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0d0718]">
        <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#07040d] p-4 md:p-8 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-5xl bg-[#110922] rounded-[32px] border border-purple-900/30 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col md:flex-row min-h-[580px]">
        <div className="relative w-full md:w-[52%] p-8 flex flex-col items-center justify-center min-h-[340px] md:min-h-full overflow-hidden">
          <div className="absolute inset-0 z-0 bg-[#f3edf8]">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#f3edf8]/60 to-[#f3edf8]" />
          </div>

          <div className="hidden md:block absolute top-0 -right-1 bottom-0 w-36 h-full pointer-events-none z-10">
            <svg
              viewBox="0 0 140 800"
              preserveAspectRatio="none"
              className="w-full h-full text-[#f3edf8] fill-current filter drop-shadow-[10px_0_15px_rgba(243,237,248,0.15)]"
            >
              <path d="M 0 0 C 70 180, 140 320, 90 520 C 50 660, 110 750, 0 800 L 0 0 Z" />
            </svg>
          </div>

          <div className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 w-20 h-[80%] bg-purple-300/20 blur-xl pointer-events-none z-0" />

          <div className="relative z-20 w-full max-w-[320px] aspect-square flex items-center justify-center">
            <Lottie
              animationData={quizAnimation}
              loop={true}
              className="w-full h-full filter drop-shadow-xl"
            />
          </div>

          {/* BADGE */}
          <div className="relative z-20 mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-purple-200/60 text-xs font-semibold text-purple-900 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-600 animate-pulse" />
            <span>AI Quiz Platform</span>
          </div>
        </div>

        <div className="w-full md:w-[48%] p-8 md:p-12 lg:p-14 flex flex-col justify-center items-center text-center relative z-20 bg-[#110922]">
          <SignedOut>
            <div className="mb-8 w-full max-w-sm">
              <h1 className="text-3xl font-extrabold text-white mb-3 tracking-tight">
                Login
              </h1>

              <p className="text-purple-300/60 text-sm leading-relaxed">
                Нэвтрэх эсвэл шинээр бүртгүүлж үргэлжлүүлнэ үү.
              </p>
            </div>

            <div className="w-full max-w-sm space-y-4">
              <SignInButton mode="modal">
                <button className="w-full py-3.5 px-4 bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-500 hover:opacity-95 text-white font-medium rounded-2xl shadow-[0_4px_20px_rgba(124,58,237,0.35)] transition-all duration-200 active:scale-[0.98] cursor-pointer">
                  Нэвтрэх
                </button>
              </SignInButton>

              <SignUpButton mode="modal">
                <button className="w-full py-3.5 px-4 bg-[#1c0f35] hover:bg-[#251445] text-purple-200 font-medium border border-purple-800/40 rounded-2xl transition-all duration-200 active:scale-[0.98] cursor-pointer">
                  Бүртгүүлэх
                </button>
              </SignUpButton>
            </div>

            <p className="text-[12px] text-purple-400/40 text-center mt-10 leading-relaxed">
              Үргэлжлүүлснээр та манай{" "}
              <span className="text-purple-300 font-medium hover:underline cursor-pointer">
                Үйлчилгээний нөхцөлийг
              </span>{" "}
              зөвшөөрч байна.
            </p>
          </SignedOut>
        </div>
      </div>
    </div>
  );
}
