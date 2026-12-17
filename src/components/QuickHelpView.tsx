import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Compass,
  PhoneCall,
} from 'lucide-react';
import {useState} from 'react';
import {
  QUICK_HELP_CATEGORIES,
  QUICK_HELP_ITEMS,
  QuickHelpCategory,
} from '../data/quickHelp';
import {SpeechSpeed, VoiceOption} from '../hooks/useSpeech';
import {SpeakButton, VoiceToolbar} from './SpeakButton';

interface QuickHelpViewProps {
  onStartGeneralCheck: () => void;
  onGoHome: () => void;
  speech: {
    isSupported: boolean;
    speakingId: string | null;
    speed: SpeechSpeed;
    setSpeed: (speed: SpeechSpeed) => void;
    spanishVoices: VoiceOption[];
    selectedVoiceURI: string | null;
    setSelectedVoiceURI: (uri: string) => void;
    speak: (text: string, id: string) => void;
    stop: () => void;
  };
}

export function QuickHelpView({
  onStartGeneralCheck,
  onGoHome,
  speech,
}: QuickHelpViewProps) {
  const [category, setCategory] = useState<QuickHelpCategory>('todas');
  const [openId, setOpenId] = useState<string | null>(QUICK_HELP_ITEMS[0].id);

  const filteredItems =
    category === 'todas'
      ? QUICK_HELP_ITEMS
      : QUICK_HELP_ITEMS.filter((item) => item.category === category);

  const handleCategoryChange = (nextCategory: QuickHelpCategory) => {
    speech.stop();
    setCategory(nextCategory);
    const nextList =
      nextCategory === 'todas'
        ? QUICK_HELP_ITEMS
        : QUICK_HELP_ITEMS.filter((item) => item.category === nextCategory);
    setOpenId(nextList[0]?.id ?? null);
  };

  const handleToggleItem = (id: string) => {
    if (openId === id) {
      speech.stop();
      setOpenId(null);
    } else {
      speech.stop();
      setOpenId(id);
    }
  };

  return (
    <div className="space-y-7 sm:space-y-8">
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-blue-900 text-white border-2 border-slate-950 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
          Consultas rápidas y dudas frecuentes
        </h1>
        <p className="text-lg sm:text-xl text-blue-50 leading-relaxed max-w-3xl">
          Toca cualquier pregunta para ver qué significa y qué pasos dar, sin escribir datos
          personales ni usar inteligencia artificial.
        </p>

        <VoiceToolbar
          isSupported={speech.isSupported}
          speed={speech.speed}
          onChangeSpeed={speech.setSpeed}
          spanishVoices={speech.spanishVoices}
          selectedVoiceURI={speech.selectedVoiceURI}
          onChangeVoice={speech.setSelectedVoiceURI}
          tone="dark"
        />
      </section>

      <div
        className="flex flex-wrap gap-2 p-1.5 bg-white border-2 border-slate-300 rounded-2xl shadow-2xs"
        role="tablist"
        aria-label="Filtrar consultas por tema"
      >
        {QUICK_HELP_CATEGORIES.map((cat) => {
          const isActive = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleCategoryChange(cat.id)}
              className={`min-h-[48px] px-4 py-2 rounded-xl text-base sm:text-lg font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-blue-700 text-white shadow-2xs'
                  : 'text-slate-800 hover:bg-slate-100'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <section aria-label="Lista de preguntas frecuentes" className="space-y-4">
        {filteredItems.map((item) => {
          const isOpen = openId === item.id;
          const speechText = `${item.question} ${item.shortAnswer} Pasos recomendados: ${item.steps
            .map((s, idx) => `${idx + 1}: ${s}`)
            .join(' ')}`;

          return (
            <article
              key={item.id}
              className={`bg-white border-2 rounded-2xl shadow-xs transition-colors ${
                isOpen ? 'border-blue-700' : 'border-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() => handleToggleItem(item.id)}
                aria-expanded={isOpen}
                className="w-full text-left p-5 sm:p-6 min-h-[76px] flex items-start justify-between gap-4 cursor-pointer rounded-2xl hover:bg-blue-50/40 transition-colors"
              >
                <div className="space-y-1 min-w-0">
                  <span className="block text-sm sm:text-base font-bold text-blue-800">
                    {item.categoryLabel}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                    {item.question}
                  </h2>
                </div>
                {isOpen ? (
                  <ChevronUp
                    className="w-7 h-7 text-blue-700 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                ) : (
                  <ChevronDown
                    className="w-7 h-7 text-slate-600 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                )}
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-200 space-y-5">
                  <p className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
                    {item.shortAnswer}
                  </p>

                  <ol className="space-y-3">
                    {item.steps.map((step, idx) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-base sm:text-lg text-slate-800 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4"
                      >
                        <span className="w-8 h-8 rounded-lg bg-blue-700 text-white font-display font-extrabold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>

                  <SpeakButton
                    isSupported={speech.isSupported}
                    isActive={speech.speakingId === `faq-${item.id}`}
                    label="Escuchar respuesta"
                    variant="primary"
                    onClick={() => speech.speak(speechText, `faq-${item.id}`)}
                  />
                </div>
              )}
            </article>
          );
        })}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        <div className="bg-white border-2 border-slate-300 rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="flex items-start gap-3.5">
            <span className="w-12 h-12 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <h2 className="text-xl font-extrabold text-slate-900">
                ¿Tu caso es distinto a estos?
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-snug">
                Haz la comprobación general de 5 preguntas para cualquier otro tipo de aviso o
                oferta.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onStartGeneralCheck}
            className="w-full min-h-[54px] px-5 py-3 rounded-xl bg-slate-900 text-white font-bold text-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Comprobar otro caso distinto
          </button>
        </div>

        <div className="bg-gradient-to-br from-emerald-800 to-teal-800 text-white border-2 border-emerald-950 rounded-2xl p-6 space-y-4 shadow-sm">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-white">
              ¿Prefieres hablar con un experto gratuito?
            </h2>
            <p className="text-base sm:text-lg text-emerald-50 leading-snug">
              En España, INCIBE atiende gratis en el 017 todos los días de 8:00 a 23:00.
            </p>
          </div>

          <a
            href="tel:017"
            className="w-full min-h-[54px] px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg inline-flex items-center justify-center gap-2.5 hover:bg-amber-300 transition-colors"
          >
            <PhoneCall className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Llamar gratis al 017 (España)</span>
          </a>
        </div>
      </section>

      <div>
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-6 py-3 rounded-xl border-2 border-slate-400 bg-white text-slate-900 text-lg font-bold hover:border-blue-700 hover:bg-blue-50 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Volver al inicio</span>
        </button>
      </div>
    </div>
  );
}
