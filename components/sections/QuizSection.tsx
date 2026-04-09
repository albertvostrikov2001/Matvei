'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCcw, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import { quizQuestions, quizResults } from '@/content/data/quiz';

export default function QuizSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isFinished, setIsFinished] = useState(false);

  const totalSteps = quizQuestions.length;
  const currentQuestion = quizQuestions[currentStep];
  const progress = ((currentStep) / totalSteps) * 100;

  function handleAnswer(optionId: string) {
    const newAnswers = { ...answers, [currentQuestion.id]: optionId };
    setAnswers(newAnswers);

    if (currentStep < totalSteps - 1) {
      setCurrentStep((s) => s + 1);
    } else {
      setIsFinished(true);
    }
  }

  function reset() {
    setCurrentStep(0);
    setAnswers({});
    setIsFinished(false);
  }

  function getResult() {
    const q1Answer = answers['q1'];
    return quizResults[q1Answer] || quizResults['default'];
  }

  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Тест"
            title="Что мешает твоему телу работать на максимум?"
            description="5 вопросов — и ты получишь персональную рекомендацию по своей ситуации."
          />
        </AnimatedSection>

        <AnimatedSection delay={0.2} className="mt-12">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <AnimatePresence mode="wait">
              {!isFinished ? (
                <motion.div
                  key={`step-${currentStep}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Progress */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-500 text-xs">Вопрос {currentStep + 1} из {totalSteps}</span>
                      <span className="text-[#F97316] text-xs font-semibold">{Math.round(((currentStep) / totalSteps) * 100)}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-[#F97316] rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.4 }}
                      />
                    </div>
                  </div>

                  {/* Question */}
                  <h3 className="text-white font-bold text-xl mb-6 leading-snug">
                    {currentQuestion.question}
                  </h3>

                  {/* Options */}
                  <div className="space-y-3">
                    {currentQuestion.options.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleAnswer(option.id)}
                        className="w-full text-left px-5 py-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-[#F97316]/40 rounded-xl text-slate-300 hover:text-white transition-all duration-200 font-medium text-sm group flex items-center gap-3"
                      >
                        <span className="w-6 h-6 rounded-lg bg-slate-700 group-hover:bg-[#F97316]/20 flex-shrink-0 flex items-center justify-center transition-colors">
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#F97316] transition-colors" />
                        </span>
                        {option.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-5">
                    <div className="w-16 h-16 bg-[#F97316]/20 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-[#F97316]" />
                    </div>
                  </div>

                  {(() => {
                    const result = getResult();
                    return (
                      <>
                        <h3 className="text-white font-bold text-xl mb-3">{result.title}</h3>
                        <p className="text-slate-300 text-sm leading-relaxed mb-6">{result.description}</p>

                        <div className="bg-[#F97316]/10 border border-[#F97316]/20 rounded-xl p-4 mb-6">
                          <span className="text-[#F97316] text-xs font-semibold uppercase tracking-wide block mb-1">
                            Рекомендованный пакет
                          </span>
                          <span className="text-white font-bold text-lg">{result.recommendedPackage}</span>
                        </div>
                      </>
                    );
                  })()}

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      href="/kontakty"
                      className="flex-1 py-3 bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
                    >
                      Записаться на консультацию
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={reset}
                      className="py-3 px-5 border border-slate-700 hover:border-slate-600 text-slate-400 hover:text-white rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Пройти снова
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
