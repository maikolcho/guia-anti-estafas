import {useEffect, useRef, useState} from 'react';
import {ChecklistView} from './components/ChecklistView';
import {Header} from './components/Header';
import {HomeView} from './components/HomeView';
import {QuickHelpView} from './components/QuickHelpView';
import {ResultView} from './components/ResultView';
import {AnswerValue, SITUATIONS, SituationId} from './data/situations';
import {useSpeech} from './hooks/useSpeech';

type Screen = 'home' | 'checklist' | 'result' | 'quick_help';

function scrollToTopAccessible() {
  const prefersReduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({top: 0, behavior: prefersReduced ? 'auto' : 'smooth'});
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedSituationId, setSelectedSituationId] =
    useState<SituationId | null>(null);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [isLargeText, setIsLargeText] = useState<boolean>(false);

  const lastAnswerTimeRef = useRef<number>(0);
  const speech = useSpeech();

  useEffect(() => {
    const root = document.documentElement;
    if (isLargeText) {
      root.classList.add('text-large');
    } else {
      root.classList.remove('text-large');
    }
    return () => {
      root.classList.remove('text-large');
    };
  }, [isLargeText]);

  const selectedSituation =
    SITUATIONS.find((s) => s.id === selectedSituationId) ?? null;

  const handleSelectSituation = (id: SituationId) => {
    speech.stop();
    lastAnswerTimeRef.current = 0;
    setSelectedSituationId(id);
    setQuestionIndex(0);
    setAnswers({});
    setScreen('checklist');
    scrollToTopAccessible();
  };

  const handleOpenQuickHelp = () => {
    speech.stop();
    lastAnswerTimeRef.current = 0;
    setSelectedSituationId(null);
    setQuestionIndex(0);
    setAnswers({});
    setScreen('quick_help');
    scrollToTopAccessible();
  };

  const handleAnswer = (questionId: string, value: AnswerValue) => {
    if (!selectedSituation) return;

    const now = Date.now();
    if (now - lastAnswerTimeRef.current < 350) {
      return;
    }
    lastAnswerTimeRef.current = now;

    speech.stop();

    const nextAnswers = {...answers, [questionId]: value};
    setAnswers(nextAnswers);

    const isLastQuestion =
      questionIndex >= selectedSituation.questions.length - 1;

    if (isLastQuestion) {
      setScreen('result');
    } else {
      setQuestionIndex((prev) => prev + 1);
    }
    scrollToTopAccessible();
  };

  const handlePrevious = () => {
    speech.stop();
    lastAnswerTimeRef.current = 0;
    if (questionIndex === 0) {
      handleResetAll();
    } else {
      setQuestionIndex((prev) => Math.max(0, prev - 1));
    }
    scrollToTopAccessible();
  };

  const handleResetAll = () => {
    speech.stop();
    lastAnswerTimeRef.current = 0;
    setSelectedSituationId(null);
    setQuestionIndex(0);
    setAnswers({});
    setScreen('home');
    scrollToTopAccessible();
  };

  const handleRepeatSituation = () => {
    speech.stop();
    lastAnswerTimeRef.current = 0;
    setQuestionIndex(0);
    setAnswers({});
    setScreen('checklist');
    scrollToTopAccessible();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EDF2F7] text-slate-900">
      <Header
        showBackHome={screen !== 'home'}
        isSpeaking={speech.isSpeaking}
        isLargeText={isLargeText}
        onToggleLargeText={() => setIsLargeText((prev) => !prev)}
        onGoHome={handleResetAll}
        onStopSpeech={speech.stop}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {screen === 'home' && (
          <HomeView
            onSelectSituation={handleSelectSituation}
            onOpenQuickHelp={handleOpenQuickHelp}
            speech={speech}
          />
        )}

        {screen === 'checklist' && selectedSituation && (
          <ChecklistView
            situation={selectedSituation}
            questionIndex={questionIndex}
            answers={answers}
            onAnswer={handleAnswer}
            onPrevious={handlePrevious}
            onReset={handleResetAll}
            speech={speech}
          />
        )}

        {screen === 'result' && selectedSituation && (
          <ResultView
            situation={selectedSituation}
            answers={answers}
            onRestartAll={handleResetAll}
            onRepeatSituation={handleRepeatSituation}
            onOpenQuickHelp={handleOpenQuickHelp}
            speech={speech}
          />
        )}

        {screen === 'quick_help' && (
          <QuickHelpView
            onStartGeneralCheck={() => handleSelectSituation('otro')}
            onGoHome={handleResetAll}
            speech={speech}
          />
        )}
      </main>

      <footer className="border-t-2 border-slate-200 bg-white py-5 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-2 text-[15px] sm:text-base text-slate-700">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <p className="font-bold text-slate-800">
              Guía Anti-Estafas · Orientación sin inteligencia artificial.
            </p>
            <p>
              Tus respuestas no se guardan ni se envían a ningún servidor.
            </p>
          </div>
          <p className="text-[14px] sm:text-[15px] text-slate-700">
            © 2026 Nelson Villalba. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
