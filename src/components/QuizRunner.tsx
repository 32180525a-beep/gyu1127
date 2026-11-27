import { useEffect } from 'react';
import { ArrowLeft, Check, RotateCcw, Type } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/questions';
import { AnswerChoice, QuizAnswer } from '../types/careerTest';

interface QuizRunnerProps {
  currentIndex: number;
  answers: QuizAnswer[];
  largeText: boolean;
  onToggleLargeText: () => void;
  onSelectChoice: (questionId: number, choice: AnswerChoice) => void;
  onJumpToQuestion: (index: number) => void;
  onPrev: () => void;
  onRestart: () => void;
  onExit: () => void;
}

const CHOICE_BUTTONS: {
  choice: AnswerChoice;
  side: 'A' | 'B';
  label: string;
  keyHint: string;
}[] = [
  { choice: 'strongA', side: 'A', label: 'A에 훨씬 가깝다', keyHint: '1' },
  { choice: 'leanA', side: 'A', label: 'A에 조금 가깝다', keyHint: '2' },
  { choice: 'leanB', side: 'B', label: 'B에 조금 가깝다', keyHint: '3' },
  { choice: 'strongB', side: 'B', label: 'B에 훨씬 가깝다', keyHint: '4' },
];

export function QuizRunner({
  currentIndex,
  answers,
  largeText,
  onToggleLargeText,
  onSelectChoice,
  onJumpToQuestion,
  onPrev,
  onRestart,
  onExit,
}: QuizRunnerProps) {
  const question = QUIZ_QUESTIONS[currentIndex];
  const total = QUIZ_QUESTIONS.length;
  const currentChoice = answers.find((a) => a.questionId === question.id)?.choice;
  const progressPercent = Math.round(((currentIndex + 1) / total) * 100);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === '1') onSelectChoice(question.id, 'strongA');
      if (e.key === '2') onSelectChoice(question.id, 'leanA');
      if (e.key === '3') onSelectChoice(question.id, 'leanB');
      if (e.key === '4') onSelectChoice(question.id, 'strongB');
      if (e.key === 'ArrowLeft' && currentIndex > 0) onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [question.id, currentIndex, onSelectChoice, onPrev]);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5E0D8]">
        <div className="flex items-center gap-3 text-sm text-[#76706A]">
          <span className="font-code-mono font-semibold text-[#9B111E]">
            {String(currentIndex + 1).padStart(2, '0')} / {total}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-[#181615]">{question.axisLabel}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLargeText}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-[2px] border transition-colors cursor-pointer min-h-[40px] ${
              largeText
                ? 'bg-[#9B111E] text-white border-[#9B111E]'
                : 'bg-white text-[#4D4844] border-[#DCD6CC] hover:border-[#181615] hover:text-[#181615]'
            }`}
          >
            <Type className="w-4 h-4" />
            <span>큰 글씨</span>
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[#4D4844] bg-white border border-[#DCD6CC] hover:text-[#181615] hover:border-[#181615] rounded-[2px] transition-colors cursor-pointer min-h-[40px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>처음부터</span>
          </button>
        </div>
      </div>

      {/* Interactive Progress Meter & Step Navigator */}
      <div className="mt-5 mb-7 space-y-3">
        <div className="h-1 w-full bg-[#E5E0D8] overflow-hidden">
          <div
            className="h-full bg-[#9B111E] transition-transform duration-200 origin-left"
            style={{ transform: `scaleX(${progressPercent / 100})` }}
          />
        </div>

        <div
          className="grid grid-cols-8 sm:grid-cols-16 gap-1.5"
          aria-label="문항 빠른 이동"
        >
          {QUIZ_QUESTIONS.map((q, idx) => {
            const isAnswered = answers.some((a) => a.questionId === q.id);
            const isCurrent = idx === currentIndex;
            const canJump = isAnswered || idx <= answers.length;
            return (
              <button
                key={q.id}
                type="button"
                disabled={!canJump}
                onClick={() => onJumpToQuestion(idx)}
                title={`${idx + 1}번 문항${isAnswered ? ' (답변 완료)' : ''}`}
                className={`font-code-mono text-xs py-1.5 rounded-[2px] border transition-colors ${
                  isCurrent
                    ? 'bg-[#9B111E] text-white border-[#9B111E] font-semibold cursor-pointer'
                    : isAnswered
                      ? 'bg-[#F4F1EC] text-[#181615] border-[#DCD6CC] hover:border-[#9B111E] cursor-pointer'
                      : 'bg-white text-[#B8B0A4] border-[#EFEBE4] cursor-not-allowed'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Reading Room Question Card */}
      <section className="bg-white border border-[#E5E0D8] rounded-[2px] p-6 sm:p-10">
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#181615] leading-[1.4]">
          {question.prompt}
        </h2>

        {/* Option A & Option B Comparison */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="border border-[#E5E0D8] bg-[#FAF8F5] rounded-[2px] p-5 sm:p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#9B111E] mb-2.5">
              <span className="font-code-mono">선택 A</span>
              <span aria-hidden="true">·</span>
              <span>{question.optionA.trait} 성향</span>
            </div>
            <h3 className="font-editorial text-lg font-bold text-[#181615] leading-snug">
              {question.optionA.title}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-[#4D4844] leading-[1.7]">
              {question.optionA.detail}
            </p>
          </div>

          <div className="border border-[#E5E0D8] bg-[#FAF8F5] rounded-[2px] p-5 sm:p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#7D5E32] mb-2.5">
              <span className="font-code-mono">선택 B</span>
              <span aria-hidden="true">·</span>
              <span>{question.optionB.trait} 성향</span>
            </div>
            <h3 className="font-editorial text-lg font-bold text-[#181615] leading-snug">
              {question.optionB.title}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-[#4D4844] leading-[1.7]">
              {question.optionB.detail}
            </p>
          </div>
        </div>

        {/* 4 Large Touch-Friendly Response Buttons */}
        <div className="mt-8 pt-7 border-t border-[#E5E0D8]">
          <p className="text-sm font-medium text-[#5C5650] mb-3.5">
            평소 나의 모습에 가장 가까운 버튼을 눌러주세요
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CHOICE_BUTTONS.map((btn) => {
              const isSelected = currentChoice === btn.choice;
              const isSideA = btn.side === 'A';
              return (
                <button
                  key={btn.choice}
                  type="button"
                  onClick={() => onSelectChoice(question.id, btn.choice)}
                  className={`relative flex items-center justify-between sm:justify-center gap-2 px-4 py-4 rounded-[2px] border text-base font-semibold transition-colors cursor-pointer min-h-[58px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181615] ${
                    isSelected
                      ? isSideA
                        ? 'bg-[#9B111E] text-white border-[#9B111E]'
                        : 'bg-[#7D5E32] text-white border-[#7D5E32]'
                      : isSideA
                        ? 'bg-white text-[#181615] border-[#DCD6CC] hover:border-[#9B111E] hover:bg-[#9B111E]/5'
                        : 'bg-white text-[#181615] border-[#DCD6CC] hover:border-[#7D5E32] hover:bg-[#7D5E32]/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {isSelected && <Check className="w-4 h-4 shrink-0" />}
                    <span>{btn.label}</span>
                  </span>
                  <span
                    className={`hidden sm:inline font-code-mono text-xs ${
                      isSelected ? 'text-white/80' : 'text-[#76706A]'
                    }`}
                  >
                    {btn.keyHint}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Controls */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={currentIndex > 0 ? onPrev : onExit}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm sm:text-base font-medium text-[#181615] hover:bg-[#F4F1EC] bg-white border border-[#DCD6CC] rounded-[2px] transition-colors cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{currentIndex > 0 ? '이전 문항' : '소개로 돌아가기'}</span>
          </button>

          <span className="text-xs sm:text-sm text-[#76706A]">
            버튼을 누르면 다음 문항으로 자동 이동합니다
          </span>
        </div>
      </section>
    </main>
  );
}
