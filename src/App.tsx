import { useCallback, useEffect, useState } from 'react';
import { BookmarkCheck } from 'lucide-react';
import { ArchetypeDirectory } from './components/ArchetypeDirectory';
import { ConsultationDrawer } from './components/ConsultationDrawer';
import { AppView, Header } from './components/Header';
import { HeroLanding } from './components/HeroLanding';
import { JobGuideSection } from './components/JobGuideSection';
import { QuizRunner } from './components/QuizRunner';
import { ResultView } from './components/ResultView';
import { AGENCY_INFO } from './data/agencyInfo';
import { SENIOR_ARCHETYPES } from './data/archetypes';
import { QUIZ_QUESTIONS } from './data/questions';
import { SeniorJobAgency } from './data/seniorAgencies';
import { AnswerChoice, QuizAnswer, TestResult } from './types/careerTest';
import { buildSyntheticResultForType } from './utils/jobRecommendation';
import { calculateTestResult } from './utils/scoring';

const STORAGE_RESULT_KEY = 'senior_career_mbti_result_v1';
const STORAGE_LARGE_TEXT_KEY = 'senior_career_mbti_large_text_v1';
const STORAGE_BOOKMARKS_KEY = 'senior_career_bookmarks_v1';
const STORAGE_AGENCY_KEY = 'senior_career_selected_agency_v1';

interface SavedAgencySelection {
  agency: SeniorJobAgency;
  distanceKm?: number;
}

function loadSavedResult(): TestResult | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_RESULT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as TestResult;
    if (parsed && parsed.code && SENIOR_ARCHETYPES[parsed.code]) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function loadSavedBookmarks(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((x): x is string => typeof x === 'string');
    }
  } catch {
    // ignore
  }
  return [];
}

function loadSavedAgency(): SavedAgencySelection | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_AGENCY_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedAgencySelection;
    if (parsed && parsed.agency && parsed.agency.id) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

function loadInitialTypeFromUrl(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const typeParam = params.get('type')?.toUpperCase();
    if (typeParam && SENIOR_ARCHETYPES[typeParam]) {
      return typeParam;
    }
  } catch {
    // ignore
  }
  return null;
}

export default function App() {
  const initialSharedType = loadInitialTypeFromUrl();

  const [savedResult, setSavedResult] = useState<TestResult | null>(() => loadSavedResult());
  const [activeResult, setActiveResult] = useState<TestResult | null>(() =>
    initialSharedType ? buildSyntheticResultForType(initialSharedType) : loadSavedResult()
  );
  const [isPreviewFromDirectory, setIsPreviewFromDirectory] = useState<boolean>(
    Boolean(initialSharedType)
  );
  const [currentView, setCurrentView] = useState<AppView>(
    initialSharedType ? 'result' : 'landing'
  );

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => loadSavedBookmarks());
  const [selectedAgencyState, setSelectedAgencyState] = useState<SavedAgencySelection | null>(() =>
    loadSavedAgency()
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [largeText, setLargeText] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_LARGE_TEXT_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (largeText) {
      root.classList.add('large-text');
    } else {
      root.classList.remove('large-text');
    }
    try {
      window.localStorage.setItem(STORAGE_LARGE_TEXT_KEY, String(largeText));
    } catch {
      // ignore
    }
  }, [largeText]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarkedIds));
    } catch {
      // ignore
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      if (selectedAgencyState) {
        window.localStorage.setItem(STORAGE_AGENCY_KEY, JSON.stringify(selectedAgencyState));
      }
    } catch {
      // ignore
    }
  }, [selectedAgencyState]);

  const handleToggleLargeText = useCallback(() => {
    setLargeText((prev) => !prev);
  }, []);

  const handleToggleBookmark = useCallback((id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleClearBookmarks = useCallback(() => {
    setBookmarkedIds([]);
  }, []);

  const handleSelectAgency = useCallback((agency: SeniorJobAgency, distanceKm?: number) => {
    setSelectedAgencyState({ agency, distanceKm });
  }, []);

  const handleStartQuiz = useCallback(() => {
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setCurrentView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback(
    (view: AppView, sectionId?: string) => {
      if (view === 'result' && savedResult) {
        setActiveResult(savedResult);
        setIsPreviewFromDirectory(false);
      }
      setCurrentView(view);
      if (sectionId) {
        window.setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [savedResult]
  );

  const handleSelectChoice = useCallback(
    (questionId: number, choice: AnswerChoice) => {
      setAnswers((prev) => {
        const filtered = prev.filter((a) => a.questionId !== questionId);
        const updated = [...filtered, { questionId, choice }];

        if (currentQuestionIndex + 1 >= QUIZ_QUESTIONS.length) {
          const computed = calculateTestResult(updated);
          setSavedResult(computed);
          setActiveResult(computed);
          setIsPreviewFromDirectory(false);
          try {
            window.localStorage.setItem(STORAGE_RESULT_KEY, JSON.stringify(computed));
          } catch {
            // ignore
          }
          setCurrentView('result');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          setCurrentQuestionIndex((idx) => idx + 1);
        }
        return updated;
      });
    },
    [currentQuestionIndex]
  );

  const handlePrevQuestion = useCallback(() => {
    setCurrentQuestionIndex((idx) => Math.max(0, idx - 1));
  }, []);

  const handleJumpToQuestion = useCallback((index: number) => {
    if (index >= 0 && index < QUIZ_QUESTIONS.length) {
      setCurrentQuestionIndex(index);
    }
  }, []);

  const handleSelectArchetype = useCallback((code: string) => {
    if (!SENIOR_ARCHETYPES[code]) return;
    setActiveResult(buildSyntheticResultForType(code));
    setIsPreviewFromDirectory(true);
    setCurrentView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const totalSavedCount =
    bookmarkedIds.length + (selectedAgencyState ? 1 : 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#181615]">
      <Header
        currentView={currentView}
        hasSavedResult={Boolean(savedResult)}
        onNavigate={handleNavigate}
        onStartQuiz={handleStartQuiz}
      />

      <div className="flex-1">
        {currentView === 'landing' && (
          <HeroLanding
            largeText={largeText}
            hasSavedResult={Boolean(savedResult)}
            savedCode={savedResult?.code}
            onToggleLargeText={handleToggleLargeText}
            onStartQuiz={handleStartQuiz}
            onViewSavedResult={() => handleNavigate('result')}
            onOpenDirectory={() => handleNavigate('directory')}
            onOpenGuide={() => handleNavigate('guide', 'business-units')}
            onOpenNearestAgency={() => handleNavigate('guide', 'nearest-agency')}
          />
        )}

        {currentView === 'quiz' && (
          <QuizRunner
            currentIndex={currentQuestionIndex}
            answers={answers}
            largeText={largeText}
            onToggleLargeText={handleToggleLargeText}
            onSelectChoice={handleSelectChoice}
            onJumpToQuestion={handleJumpToQuestion}
            onPrev={handlePrevQuestion}
            onRestart={handleStartQuiz}
            onExit={() => handleNavigate('landing')}
          />
        )}

        {currentView === 'result' && activeResult && (
          <ResultView
            result={activeResult}
            isPreviewFromDirectory={isPreviewFromDirectory}
            largeText={largeText}
            bookmarkedIds={bookmarkedIds}
            selectedAgencyId={selectedAgencyState?.agency.id ?? null}
            onToggleLargeText={handleToggleLargeText}
            onRetakeQuiz={handleStartQuiz}
            onSelectArchetype={handleSelectArchetype}
            onOpenDirectory={() => handleNavigate('directory')}
            onToggleBookmark={handleToggleBookmark}
            onSelectAgency={handleSelectAgency}
            onOpenConsultationDrawer={() => setDrawerOpen(true)}
          />
        )}

        {currentView === 'directory' && (
          <ArchetypeDirectory
            onSelectArchetype={handleSelectArchetype}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {currentView === 'guide' && (
          <JobGuideSection
            savedCode={savedResult?.code}
            bookmarkedIds={bookmarkedIds}
            selectedAgencyId={selectedAgencyState?.agency.id ?? null}
            onStartQuiz={handleStartQuiz}
            onSelectArchetype={handleSelectArchetype}
            onToggleBookmark={handleToggleBookmark}
            onSelectAgency={handleSelectAgency}
          />
        )}
      </div>

      {/* Compact Interactive Consultation Checklist Trigger */}
      {(totalSavedCount > 0 || savedResult) && currentView !== 'quiz' && (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#181615] hover:bg-[#9B111E] border border-white/15 rounded-[2px] shadow-md transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
        >
          <BookmarkCheck className="w-4 h-4 text-[#D6B88D]" />
          <span>상담 준비표</span>
          <span className="font-code-mono text-xs bg-[#9B111E] px-1.5 py-0.5 rounded-[2px]">
            {totalSavedCount}
          </span>
        </button>
      )}

      <ConsultationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        savedTypeCode={savedResult?.code ?? activeResult?.code}
        savedItemIds={bookmarkedIds}
        onRemoveItem={handleToggleBookmark}
        onClearItems={handleClearBookmarks}
        selectedAgency={selectedAgencyState?.agency ?? null}
        selectedAgencyDistanceKm={selectedAgencyState?.distanceKm}
      />

      {/* Quiet Institutional Editorial Footer */}
      <footer className="mt-20 border-t border-[#E5E0D8] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-sm text-[#5C5650]">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={AGENCY_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center hover:opacity-80 transition-opacity"
                aria-label="천안시시니어클럽 공식 홈페이지 새 창으로 열기"
              >
                <img
                  src="/assets/aistudio/image_9a205bd5.png"
                  alt={AGENCY_INFO.fullName}
                  referrerPolicy="no-referrer"
                  className="h-8 w-auto object-contain"
                />
              </a>
              <span className="hidden sm:inline text-[#D6D0C6]" aria-hidden="true">
                |
              </span>
              <span className="text-[#4D4844] font-medium">
                인생2막 나침반 · 시니어 일자리 성향 테스트
              </span>
            </div>
            <p className="text-xs text-[#76706A]">
              {AGENCY_INFO.address} · 대표전화{' '}
              <span className="font-code-mono text-[#181615]">{AGENCY_INFO.phones[0]}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <button
              type="button"
              onClick={() => handleNavigate('directory')}
              className="text-[#5C5650] hover:text-[#181615] transition-colors cursor-pointer"
            >
              16가지 유형 도감
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('guide', 'nearest-agency')}
              className="text-[#5C5650] hover:text-[#181615] transition-colors cursor-pointer"
            >
              가까운 기관 찾기
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('guide', 'business-units')}
              className="text-[#5C5650] hover:text-[#181615] transition-colors cursor-pointer"
            >
              사업단 안내
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('guide', 'programs')}
              className="text-[#5C5650] hover:text-[#181615] transition-colors cursor-pointer"
            >
              일자리 제도 안내
            </button>
            <a
              href={AGENCY_INFO.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#9B111E] hover:text-[#7C0D18] underline underline-offset-4 transition-colors"
            >
              기관 홈페이지
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
