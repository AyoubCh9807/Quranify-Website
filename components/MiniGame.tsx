'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, RefreshCcw, HelpCircle, Download } from 'lucide-react';

const questions = [
  {
    verse: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    options: ["Al-Fatihah", "Al-Baqarah", "Al-Ikhlas", "An-Nas"],
    answer: "Al-Fatihah"
  },
  {
    verse: "قُلْ هُوَ اللَّهُ أَحَدٌ",
    options: ["Al-Falaq", "Al-Ikhlas", "An-Nas", "Al-Kafirun"],
    answer: "Al-Ikhlas"
  },
  {
    verse: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
    options: ["Al-Ma'un", "Al-Kawthar", "Al-Qadr", "Al-Fil"],
    answer: "Al-Kawthar"
  }
];

export function MiniGame() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleOptionClick = (option: string) => {
    if (selectedOption) return;

    setSelectedOption(option);
    const correct = option === questions[currentStep].answer;
    setIsCorrect(correct);
    if (correct) setScore(score + 1);

    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep(currentStep + 1);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const resetGame = () => {
    setCurrentStep(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setScore(0);
    setShowResult(false);
  };

  return (
    <section className="py-24 bg-red-900/10 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-red-950 rounded-[3rem] md:rounded-[4rem] border border-white/10 p-6 md:p-16 shadow-[0_0_100px_-20px_rgba(220,38,38,0.3)] relative overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-30" />

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4 font-lexend tracking-tight">
              Test your <span className="text-yellow-400">Knowledge</span>
            </h2>
            <p className="text-red-100/40 font-lexend uppercase tracking-[0.3em] text-[10px] font-black">
              Interactive Challenge: Identify the Surah
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-10"
              >
                <div className="bg-white/5 rounded-[3rem] p-10 md:p-16 text-center border border-white/5 relative group">
                  <div className="absolute inset-0 bg-yellow-400/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-[3rem] blur-xl" />
                  <p className="text-3xl md:text-6xl font-amiri text-white mb-8 leading-[1.8] relative z-10">
                    {questions[currentStep].verse}
                  </p>
                  <div className="flex justify-center gap-3">
                    {questions.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1.5 rounded-full transition-all duration-500 ${i === currentStep ? 'w-12 bg-yellow-400' : 'w-3 bg-white/10'}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {questions[currentStep].options.map((option) => {
                    const isSelected = selectedOption === option;
                    const isCorrectOption = option === questions[currentStep].answer;

                    let bgColor = "bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20";
                    if (isSelected) {
                      bgColor = isCorrect ? "bg-green-500/20 border-green-500/50 text-green-400" : "bg-red-500/20 border-red-500/50 text-red-400 animate-shake";
                    } else if (selectedOption && isCorrectOption) {
                      bgColor = "bg-green-500/20 border-green-500/50 text-green-400";
                    }

                    return (
                      <motion.button
                        key={option}
                        onClick={() => handleOptionClick(option)}
                        disabled={!!selectedOption}
                        whileHover={!selectedOption ? { scale: 1.02, x: 5 } : {}}
                        whileTap={!selectedOption ? { scale: 0.98 } : {}}
                        className={`p-6 rounded-2xl border text-lg font-bold transition-all flex items-center justify-between font-lexend ${bgColor}`}
                      >
                        {option}
                        {isSelected && (
                          isCorrect ? <CheckCircle2 className="w-6 h-6 animate-pulse" /> : <XCircle className="w-6 h-6" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <motion.div
                  initial={{ rotate: -10, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-32 h-32 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_rgba(234,179,8,0.4)]"
                >
                  <span className="text-5xl font-black text-red-950 font-lexend">{score}/{questions.length}</span>
                </motion.div>
                <h3 className="text-4xl font-black text-white mb-4 font-lexend">Mubarak!</h3>
                <p className="text-red-100/60 mb-12 max-w-md mx-auto font-jakarta text-lg">
                  You&apos;ve completed the intro challenge. Ready to master more surahs?
                </p>
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                  <button
                    onClick={resetGame}
                    className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-5 rounded-2xl font-bold transition-all font-lexend border border-white/10"
                  >
                    <RefreshCcw className="w-5 h-5" />
                    Reset Quiz
                  </button>
                  <a
                    href="/app-arm64-v8a-release.apk"
                    download
                    className="flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-red-950 px-10 py-5 rounded-2xl font-black transition-all shadow-xl shadow-yellow-400/20 font-lexend hover:scale-105 active:scale-95 text-center"
                  >
                    <Download className="w-5 h-5" />
                    Download Full App
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-red-600/10 blur-[120px] rounded-full -ml-48 pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-yellow-400/5 blur-[120px] rounded-full -mr-48 pointer-events-none" />
    </section>
  );
}
