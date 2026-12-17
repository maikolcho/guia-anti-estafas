import {
  Banknote,
  BookOpenCheck,
  Check,
  ChevronRight,
  Compass,
  Landmark,
  Lock,
  MessageSquareWarning,
  Monitor,
  Package,
  PhoneIncoming,
  Share2,
  ShoppingBag,
  WifiOff,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {SITUATIONS, SituationDefinition, SituationId} from '../data/situations';
import {SpeechSpeed, VoiceOption} from '../hooks/useSpeech';
import {PWAInstallCard} from './PWAInstallButton';
import {SpeakButton, VoiceToolbar} from './SpeakButton';

interface HomeViewProps {
  onSelectSituation: (id: SituationId) => void;
  onOpenQuickHelp: () => void;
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

function getSituationTheme(id: SituationId) {
  switch (id) {
    case 'mensaje':
      return {
        Icon: MessageSquareWarning,
        card: 'bg-white border-blue-300 hover:border-blue-700 hover:bg-blue-50/70',
        iconBox: 'bg-blue-700 text-white',
        chevron: 'text-blue-700',
      };
    case 'llamada':
      return {
        Icon: PhoneIncoming,
        card: 'bg-white border-emerald-300 hover:border-emerald-700 hover:bg-emerald-50/70',
        iconBox: 'bg-emerald-700 text-white',
        chevron: 'text-emerald-700',
      };
    case 'dinero':
      return {
        Icon: Banknote,
        card: 'bg-white border-amber-400 hover:border-amber-700 hover:bg-amber-50/70',
        iconBox: 'bg-amber-600 text-white',
        chevron: 'text-amber-700',
      };
    case 'administracion':
      return {
        Icon: Landmark,
        card: 'bg-white border-cyan-300 hover:border-cyan-700 hover:bg-cyan-50/70',
        iconBox: 'bg-cyan-700 text-white',
        chevron: 'text-cyan-700',
      };
    case 'paquete':
      return {
        Icon: Package,
        card: 'bg-white border-orange-300 hover:border-orange-700 hover:bg-orange-50/70',
        iconBox: 'bg-orange-600 text-white',
        chevron: 'text-orange-700',
      };
    case 'compraventa':
      return {
        Icon: ShoppingBag,
        card: 'bg-white border-rose-300 hover:border-rose-700 hover:bg-rose-50/70',
        iconBox: 'bg-rose-700 text-white',
        chevron: 'text-rose-700',
      };
    case 'soporte':
      return {
        Icon: Monitor,
        card: 'bg-white border-indigo-300 hover:border-indigo-700 hover:bg-indigo-50/70',
        iconBox: 'bg-indigo-700 text-white',
        chevron: 'text-indigo-700',
      };
    case 'otro':
      return {
        Icon: Compass,
        card: 'bg-white border-slate-400 hover:border-slate-800 hover:bg-slate-100/70',
        iconBox: 'bg-slate-800 text-white',
        chevron: 'text-slate-800',
      };
  }
}

export function HomeView({
  onSelectSituation,
  onOpenQuickHelp,
  speech,
}: HomeViewProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const handleShareApp = async () => {
    const shareUrl = window.location.origin + window.location.pathname;
    const shareData = {
      title: 'Guía Anti-Estafas — Señales de engaño',
      text: 'Te comparto esta guía sencilla y gratuita para comprobar si un mensaje, llamada o petición de dinero tiene señales de engaño.',
      url: shareUrl,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User canceled or browser rejected Web Share; fallback to copy
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 3000);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const introSpeechText =
    'Bienvenido a Guía Anti-Estafas. Esta guía sencilla te ayuda a reconocer señales habituales de engaño en mensajes, llamadas, multas, compras o peticiones de dinero. No tienes que escribir contraseñas ni datos personales, y tus respuestas no se guardan. Elige abajo qué situación quieres comprobar, o entra en Consultas rápidas si tienes otra duda.';

  return (
    <div className="space-y-8 sm:space-y-10">
      {!isOnline && (
        <div
          role="status"
          className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-4 flex items-center gap-3 text-amber-950"
        >
          <WifiOff className="w-6 h-6 text-amber-800 shrink-0" aria-hidden="true" />
          <p className="text-base sm:text-lg font-bold">
            Estás sin conexión a internet. La guía sigue funcionando normalmente en tu dispositivo.
          </p>
        </div>
      )}

      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-sky-800 text-white border-2 border-blue-950 rounded-3xl p-6 sm:p-9 shadow-sm">
        <div className="max-w-3xl space-y-5">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            ¿Tienes dudas con un mensaje, una llamada o un pago?
          </h1>
          <p className="text-lg sm:text-xl text-blue-50 leading-relaxed">
            Responde unas preguntas muy breves para detectar señales habituales de engaño y saber
            qué pasos prudentes seguir antes de contestar, pulsar un enlace o pagar.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
            <SpeakButton
              isSupported={speech.isSupported}
              isActive={speech.speakingId === 'home-intro'}
              label="Escuchar explicación"
              variant="amber"
              onClick={() => speech.speak(introSpeechText, 'home-intro')}
            />

            <div className="flex items-start sm:items-center gap-2.5 text-base sm:text-lg text-blue-50">
              <Lock className="w-5 h-5 text-amber-300 shrink-0 mt-1 sm:mt-0" aria-hidden="true" />
              <span>
                Sin contraseñas ni datos personales. Nada se guarda ni se envía fuera de tu pantalla.
              </span>
            </div>
          </div>

          <VoiceToolbar
            isSupported={speech.isSupported}
            speed={speech.speed}
            onChangeSpeed={speech.setSpeed}
            spanishVoices={speech.spanishVoices}
            selectedVoiceURI={speech.selectedVoiceURI}
            onChangeVoice={speech.setSelectedVoiceURI}
            tone="dark"
          />
        </div>
      </section>

      <section aria-labelledby="situaciones-titulo" className="space-y-5">
        <div className="space-y-1">
          <h2
            id="situaciones-titulo"
            className="text-2xl sm:text-3xl font-extrabold text-slate-900"
          >
            Elige qué ha pasado
          </h2>
          <p className="text-lg sm:text-xl text-slate-700">
            Toca una tarjeta de color para empezar una comprobación paso a paso.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {SITUATIONS.map((situation: SituationDefinition) => {
            const theme = getSituationTheme(situation.id);
            const Icon = theme.Icon;
            return (
              <button
                key={situation.id}
                type="button"
                onClick={() => onSelectSituation(situation.id)}
                className={`group w-full text-left border-2 rounded-2xl p-5 sm:p-6 min-h-[112px] flex items-start justify-between gap-4 active:scale-[0.99] transition-all cursor-pointer shadow-xs ${theme.card}`}
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${theme.iconBox}`}
                  >
                    <Icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <span className="block font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                      {situation.title}
                    </span>
                    <span className="block text-base sm:text-lg text-slate-800 leading-snug">
                      {situation.shortDescription}
                    </span>
                    <span className="block text-sm sm:text-base text-slate-600 pt-0.5">
                      {situation.exampleHint}
                    </span>
                  </div>
                </div>

                <ChevronRight
                  className={`w-7 h-7 shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 ${theme.chevron}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </section>

      <section className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-6 sm:p-7 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-start gap-4 min-w-0">
          <span className="w-14 h-14 rounded-2xl bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <BookOpenCheck className="w-7 h-7" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-slate-900">
              ¿Tienes otra duda o quieres consultar trucos frecuentes?
            </h2>
            <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
              Consulta qué es el Bizum inverso, qué hacer si enviaste tu DNI, códigos QR o qué
              hacer si ya diste tu tarjeta.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenQuickHelp}
          className="min-h-[58px] px-6 py-3.5 rounded-xl bg-slate-900 text-white font-display font-extrabold text-lg inline-flex items-center justify-center gap-2.5 hover:bg-slate-800 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        >
          <span>Abrir consultas rápidas</span>
          <ChevronRight className="w-5 h-5 shrink-0" aria-hidden="true" />
        </button>
      </section>

      <section
        aria-label="Compartir y guardar"
        className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
      >
        <div className="bg-white border-2 border-slate-300 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <span className="w-12 h-12 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center shrink-0">
              <Share2 className="w-6 h-6" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-slate-900">
                Compartir con un familiar
              </h3>
              <p className="text-base sm:text-lg text-slate-700 leading-snug">
                Envía esta guía por WhatsApp o mensaje a alguien a quien pueda ayudarle.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleShareApp}
            className="w-full min-h-[54px] px-5 py-3 rounded-xl border-2 border-emerald-700 bg-emerald-700 text-white font-bold text-lg inline-flex items-center justify-center gap-2.5 hover:bg-emerald-800 transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Enlace copiado</span>
              </>
            ) : (
              <>
                <Share2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Compartir esta página</span>
              </>
            )}
          </button>
        </div>

        <PWAInstallCard />
      </section>
    </div>
  );
}
