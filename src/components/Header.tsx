import {Home, ShieldCheck, Square, Type} from 'lucide-react';

interface HeaderProps {
  showBackHome: boolean;
  isSpeaking: boolean;
  isLargeText: boolean;
  onToggleLargeText: () => void;
  onGoHome: () => void;
  onStopSpeech: () => void;
}

export function Header({
  showBackHome,
  isSpeaking,
  isLargeText,
  onToggleLargeText,
  onGoHome,
  onStopSpeech,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b-2 border-slate-200 shadow-2xs">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2 min-h-[44px] text-left cursor-pointer whitespace-nowrap shrink-0 rounded-lg px-1"
          aria-label="Guía Anti-Estafas, ir al inicio"
        >
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-blue-700 text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          </span>
          <span className="font-display text-[15px] sm:text-[21px] font-extrabold tracking-tight text-slate-900">
            Guía Anti-Estafas
          </span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={isLargeText}
            aria-label={isLargeText ? 'Cambiar a letra normal' : 'Cambiar a letra grande'}
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-xl border-2 text-[14px] sm:text-[15px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isLargeText
                ? 'bg-blue-700 border-blue-800 text-white'
                : 'bg-slate-50 border-slate-300 text-slate-900 hover:border-blue-700 hover:bg-blue-50'
            }`}
          >
            <Type className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">{isLargeText ? 'Normal' : 'Letra +'}</span>
            <span className="hidden sm:inline">
              {isLargeText ? 'Letra grande' : 'Letra +'}
            </span>
          </button>

          {isSpeaking && (
            <button
              type="button"
              onClick={onStopSpeech}
              aria-label="Parar lectura en voz alta"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-xl bg-rose-700 text-white text-[14px] sm:text-[15px] font-bold hover:bg-rose-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Square className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Parar</span>
              <span className="hidden sm:inline">Parar voz</span>
            </button>
          )}

          {showBackHome && (
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-xl border-2 border-blue-700 bg-blue-50 text-blue-950 text-[14px] sm:text-[15px] font-bold hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Home className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
              <span>Inicio</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
