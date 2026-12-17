import {Gauge, Square, Volume2} from 'lucide-react';
import {SpeechSpeed, VoiceOption} from '../hooks/useSpeech';

interface SpeakButtonProps {
  isSupported: boolean;
  isActive: boolean;
  label?: string;
  activeLabel?: string;
  variant?: 'primary' | 'amber' | 'surface';
  onClick: () => void;
  className?: string;
}

export function SpeakButton({
  isSupported,
  isActive,
  label = 'Escuchar en voz alta',
  activeLabel = 'Parar lectura',
  variant = 'primary',
  onClick,
  className = '',
}: SpeakButtonProps) {
  if (!isSupported) {
    return null;
  }

  const idleClasses =
    variant === 'amber'
      ? 'bg-amber-400 text-slate-950 border-amber-300 hover:bg-amber-300 shadow-sm'
      : variant === 'surface'
        ? 'bg-blue-50 text-blue-950 border-blue-400 hover:bg-blue-100 hover:border-blue-700'
        : 'bg-blue-700 text-white border-blue-800 hover:bg-blue-800 shadow-sm';

  const activeClasses =
    'bg-rose-700 text-white border-rose-800 hover:bg-rose-800 shadow-sm';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`inline-flex items-center justify-center gap-3 min-h-[54px] px-5 py-3 rounded-xl border-2 font-bold text-base sm:text-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
        isActive ? activeClasses : idleClasses
      } ${className}`}
    >
      {isActive ? (
        <Square className="w-5 h-5 shrink-0 fill-current" aria-hidden="true" />
      ) : (
        <Volume2 className="w-6 h-6 shrink-0" aria-hidden="true" />
      )}
      <span>{isActive ? activeLabel : label}</span>
    </button>
  );
}

interface VoiceToolbarProps {
  isSupported: boolean;
  speed: SpeechSpeed;
  onChangeSpeed: (speed: SpeechSpeed) => void;
  spanishVoices: VoiceOption[];
  selectedVoiceURI: string | null;
  onChangeVoice: (uri: string) => void;
  tone?: 'dark' | 'light';
}

export function VoiceToolbar({
  isSupported,
  speed,
  onChangeSpeed,
  spanishVoices,
  selectedVoiceURI,
  onChangeVoice,
  tone = 'light',
}: VoiceToolbarProps) {
  if (!isSupported) {
    return null;
  }

  const isDark = tone === 'dark';

  return (
    <div
      className={`flex flex-wrap items-center gap-3 rounded-xl p-3 border ${
        isDark
          ? 'bg-blue-950/60 border-blue-700 text-white'
          : 'bg-slate-50 border-slate-300 text-slate-900'
      }`}
    >
      <div className="flex items-center gap-2 shrink-0">
        <Gauge
          className={`w-5 h-5 shrink-0 ${isDark ? 'text-amber-300' : 'text-blue-700'}`}
          aria-hidden="true"
        />
        <span className="text-sm sm:text-base font-bold">Ritmo de voz:</span>
      </div>

      <div
        className={`inline-flex rounded-lg p-1 gap-1 border ${
          isDark ? 'bg-blue-900 border-blue-700' : 'bg-white border-slate-300'
        }`}
        role="group"
        aria-label="Velocidad de lectura en voz alta"
      >
        <button
          type="button"
          onClick={() => onChangeSpeed('normal')}
          aria-pressed={speed === 'normal'}
          className={`min-h-[40px] px-3.5 py-1.5 rounded-md text-sm sm:text-base font-bold transition-colors cursor-pointer whitespace-nowrap ${
            speed === 'normal'
              ? isDark
                ? 'bg-amber-400 text-slate-950'
                : 'bg-blue-700 text-white'
              : isDark
                ? 'text-blue-100 hover:bg-blue-800'
                : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          Normal
        </button>
        <button
          type="button"
          onClick={() => onChangeSpeed('slow')}
          aria-pressed={speed === 'slow'}
          className={`min-h-[40px] px-3.5 py-1.5 rounded-md text-sm sm:text-base font-bold transition-colors cursor-pointer whitespace-nowrap ${
            speed === 'slow'
              ? isDark
                ? 'bg-amber-400 text-slate-950'
                : 'bg-blue-700 text-white'
              : isDark
                ? 'text-blue-100 hover:bg-blue-800'
                : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          Más despacio
        </button>
      </div>

      {spanishVoices.length > 1 && (
        <label className="flex items-center gap-2 text-sm sm:text-base font-bold ml-auto min-w-0">
          <span className="whitespace-nowrap">Voz:</span>
          <select
            value={selectedVoiceURI ?? ''}
            onChange={(e) => onChangeVoice(e.target.value)}
            aria-label="Elegir voz en español"
            className={`min-h-[40px] max-w-[210px] rounded-lg px-2.5 py-1.5 text-sm sm:text-base font-normal border cursor-pointer truncate ${
              isDark
                ? 'bg-blue-900 border-blue-600 text-white'
                : 'bg-white border-slate-300 text-slate-900'
            }`}
          >
            {spanishVoices.map((voice) => (
              <option key={voice.voiceURI} value={voice.voiceURI}>
                {voice.label}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
}
