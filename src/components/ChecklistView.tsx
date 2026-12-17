import {
  ArrowLeft,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {AnswerValue, SituationDefinition, SituationId} from '../data/situations';
import {SpeechSpeed, VoiceOption} from '../hooks/useSpeech';
import {SpeakButton, VoiceToolbar} from './SpeakButton';

interface ChecklistViewProps {
  situation: SituationDefinition;
  questionIndex: number;
  answers: Record<string, AnswerValue>;
  onAnswer: (questionId: string, value: AnswerValue) => void;
  onPrevious: () => void;
  onReset: () => void;
  speech: {
    isSupported: boolean;
    speakingId: string | null;
    speed: SpeechSpeed;
    setSpeed: (speed: SpeechSpeed) => void;
    spanishVoices: VoiceOption[];
    selectedVoiceURI: string | null;
    setSelectedVoiceURI: (uri: string) => void;
    speak: (text: string, id: string) => void;
  };
}

function getSituationBannerColor(id: SituationId): string {
  switch (id) {
    case 'mensaje':
      return 'bg-blue-800 text-white border-blue-900';
    case 'llamada':
      return 'bg-emerald-800 text-white border-emerald-900';
    case 'dinero':
      return 'bg-amber-700 text-white border-amber-800';
    case 'administracion':
      return 'bg-cyan-800 text-white border-cyan-900';
    case 'paquete':
      return 'bg-orange-700 text-white border-orange-800';
    case 'compraventa':
      return 'bg-rose-800 text-white border-rose-900';
    case 'soporte':
      return 'bg-indigo-800 text-white border-indigo-900';
    case 'otro':
      return 'bg-slate-800 text-white border-slate-900';
  }
}

const ANSWER_OPTIONS: {
  value: AnswerValue;
  label: string;
  sublabel: string;
  Icon: typeof CheckCircle2;
  idleCard: string;
  idleIconWrap: string;
  selectedCard: string;
  selectedSub: string;
}[] = [
  {
    value: 'si',
    label: 'Sí',
    sublabel: 'Esto ocurre en lo que he recibido',
    Icon: CheckCircle2,
    idleCard:
      'bg-white border-blue-300 text-slate-900 hover:border-blue-700 hover:bg-blue-50',
    idleIconWrap: 'bg-blue-100 text-blue-800 border border-blue-300',
    selectedCard: 'bg-blue-700 border-blue-900 text-white shadow-sm',
    selectedSub: 'text-blue-100',
  },
  {
    value: 'no',
    label: 'No',
    sublabel: 'No ocurre esto',
    Icon: XCircle,
    idleCard:
      'bg-white border-emerald-300 text-slate-900 hover:border-emerald-700 hover:bg-emerald-50',
    idleIconWrap: 'bg-emerald-100 text-emerald-800 border border-emerald-300',
    selectedCard: 'bg-emerald-700 border-emerald-900 text-white shadow-sm',
    selectedSub: 'text-emerald-100',
  },
  {
    value: 'no_seguro',
    label: 'No estoy seguro',
    sublabel: 'Tengo dudas o no puedo verlo bien',
    Icon: HelpCircle,
    idleCard:
      'bg-white border-amber-400 text-slate-900 hover:border-amber-700 hover:bg-amber-50',
    idleIconWrap: 'bg-amber-100 text-amber-900 border border-amber-300',
    selectedCard: 'bg-amber-700 border-amber-900 text-white shadow-sm',
    selectedSub: 'text-amber-100',
  },
];

export function ChecklistView({
  situation,
  questionIndex,
  answers,
  onAnswer,
  onPrevious,
  onReset,
  speech,
}: ChecklistViewProps) {
  const total = situation.questions.length;
  const safeIndex = Math.min(Math.max(0, questionIndex), total - 1);
  const currentQuestion = situation.questions[safeIndex];
  const currentAnswer = answers[currentQuestion.id];
  const progressPercent = Math.round(((safeIndex + 1) / total) * 100);

  const questionSpeechText = `Pregunta ${safeIndex + 1} de ${total}. ${currentQuestion.question} ${currentQuestion.helper}. Puedes elegir: Sí, No, o No estoy seguro.`;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div
        className={`rounded-2xl border-2 p-4 sm:p-5 space-y-3 shadow-xs ${getSituationBannerColor(
          situation.id
        )}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-base sm:text-lg font-bold">
          <span>Situación: {situation.title}</span>
          <span className="tabular-nums">
            Pregunta {safeIndex + 1} de {total}
          </span>
        </div>

        <div
          className="w-full h-3.5 bg-white/25 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={safeIndex + 1}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-label={`Progreso: pregunta ${safeIndex + 1} de ${total}`}
        >
          <div
            className="h-full bg-amber-300 transition-all duration-200"
            style={{width: `${progressPercent}%`}}
          />
        </div>
      </div>

      <section className="bg-white border-2 border-slate-300 rounded-2xl p-6 sm:p-8 shadow-xs space-y-5">
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
            {currentQuestion.question}
          </h1>
          <p className="text-lg sm:text-xl text-slate-700 leading-relaxed">
            {currentQuestion.helper}
          </p>
        </div>

        <div className="space-y-3">
          <SpeakButton
            isSupported={speech.isSupported}
            isActive={speech.speakingId === `question-${currentQuestion.id}`}
            label="Escuchar pregunta"
            variant="primary"
            onClick={() =>
              speech.speak(questionSpeechText, `question-${currentQuestion.id}`)
            }
          />

          <VoiceToolbar
            isSupported={speech.isSupported}
            speed={speech.speed}
            onChangeSpeed={speech.setSpeed}
            spanishVoices={speech.spanishVoices}
            selectedVoiceURI={speech.selectedVoiceURI}
            onChangeVoice={speech.setSelectedVoiceURI}
            tone="light"
          />
        </div>
      </section>

      <section aria-label="Opciones de respuesta" className="space-y-3.5">
        {ANSWER_OPTIONS.map((opt) => {
          const isSelected = currentAnswer === opt.value;
          const Icon = opt.Icon;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onAnswer(currentQuestion.id, opt.value)}
              className={`w-full min-h-[76px] px-5 py-4 rounded-2xl border-2 text-left flex items-center gap-4 transition-all cursor-pointer active:scale-[0.99] shadow-xs ${
                isSelected ? opt.selectedCard : opt.idleCard
              }`}
            >
              <span
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  isSelected ? 'bg-white/20 text-white' : opt.idleIconWrap
                }`}
              >
                <Icon className="w-7 h-7" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block font-display text-xl sm:text-2xl font-extrabold leading-tight">
                  {opt.label}
                </span>
                <span
                  className={`block text-base sm:text-lg mt-0.5 ${
                    isSelected ? opt.selectedSub : 'text-slate-700'
                  }`}
                >
                  {opt.sublabel}
                </span>
              </div>
            </button>
          );
        })}
      </section>

      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrevious}
          className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-5 py-3 rounded-xl border-2 border-slate-400 bg-white text-slate-900 text-base sm:text-lg font-bold hover:border-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>
            {safeIndex === 0 ? 'Cambiar situación' : 'Pregunta anterior'}
          </span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-5 py-3 rounded-xl border-2 border-rose-300 bg-white text-rose-800 text-base sm:text-lg font-bold hover:border-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Borrar y empezar de nuevo</span>
        </button>
      </div>
    </div>
  );
}
