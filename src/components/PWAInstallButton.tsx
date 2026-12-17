import {Download, Share, Smartphone, X} from 'lucide-react';
import {useState} from 'react';
import {usePWAInstall} from '../hooks/usePWAInstall';

export function PWAInstallCard() {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || (!isInstallable && !isIOS)) {
    return null;
  }

  return (
    <div className="bg-white border-2 border-slate-300 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4">
      <div className="flex items-start gap-3.5">
        <span className="w-12 h-12 rounded-xl bg-blue-100 border border-blue-300 text-blue-800 flex items-center justify-center shrink-0">
          <Smartphone className="w-6 h-6" aria-hidden="true" />
        </span>
        <div className="space-y-1">
          <h3 className="text-xl font-extrabold text-slate-900">
            Guardar en la pantalla del móvil
          </h3>
          <p className="text-base sm:text-lg text-slate-700 leading-snug">
            Ten Guía Anti-Estafas siempre a mano como un icono, incluso con poca cobertura.
          </p>
        </div>
      </div>

      {isInstallable ? (
        <button
          type="button"
          onClick={install}
          className="w-full min-h-[54px] px-5 py-3 rounded-xl bg-blue-700 text-white font-bold text-lg inline-flex items-center justify-center gap-2.5 hover:bg-blue-800 transition-colors cursor-pointer"
        >
          <Download className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Instalar acceso directo</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="w-full min-h-[54px] px-5 py-3 rounded-xl bg-blue-700 text-white font-bold text-lg inline-flex items-center justify-center gap-2.5 hover:bg-blue-800 transition-colors cursor-pointer"
        >
          <Share className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Cómo guardar en iPhone / iPad</span>
        </button>
      )}

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border-2 border-slate-300 p-6 shadow-xl space-y-5">
            <div className="flex items-start justify-between gap-3">
              <h4
                id="ios-install-title"
                className="text-2xl font-extrabold text-slate-900 leading-snug"
              >
                Guardar en tu iPhone o iPad
              </h4>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Cerrar instrucciones"
                className="min-w-[44px] min-h-[44px] rounded-xl border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <ol className="space-y-3 text-lg text-slate-800 leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-blue-700 text-white font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                  1
                </span>
                <span>
                  Toca el botón <strong>Compartir</strong> (el cuadrado con la flecha hacia arriba) en Safari.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-blue-700 text-white font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                  2
                </span>
                <span>
                  Baja un poco y pulsa <strong>«Añadir a pantalla de inicio»</strong>.
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full min-h-[54px] rounded-xl bg-slate-900 text-white font-bold text-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
