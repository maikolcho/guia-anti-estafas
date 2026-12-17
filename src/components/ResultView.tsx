import {
  AlertTriangle,
  ExternalLink,
  HelpCircle,
  Info,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  AnswerValue,
  AssessmentLevel,
  SituationDefinition,
  evaluateChecklist,
} from '../data/situations';
import {SpeechSpeed, VoiceOption} from '../hooks/useSpeech';
import {SpeakButton, VoiceToolbar} from './SpeakButton';

interface ResultViewProps {
  situation: SituationDefinition;
  answers: Record<string, AnswerValue>;
  onRestartAll: () => void;
  onRepeatSituation: () => void;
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

function getLevelStyles(level: AssessmentLevel) {
  switch (level) {
    case 'alto':
      return {
        container: 'bg-red-50 border-red-500 text-slate-900',
        label: 'Orientación: Cuidado alto',
        labelClass: 'text-red-900',
        iconBox: 'bg-red-700 text-white',
        Icon: ShieldAlert,
      };
    case 'precaucion':
      return {
        container: 'bg-amber-50 border-amber-500 text-slate-900',
        label: 'Orientación: Precaución',
        labelClass: 'text-amber-950',
        iconBox: 'bg-amber-600 text-white',
        Icon: AlertTriangle,
      };
    case 'bajo':
      return {
        container: 'bg-teal-50 border-teal-500 text-slate-900',
        label: 'Orientación: Pocas señales marcadas',
        labelClass: 'text-teal-950',
        iconBox: 'bg-teal-700 text-white',
        Icon: ShieldCheck,
      };
  }
}

export function ResultView({
  situation,
  answers,
  onRestartAll,
  onRepeatSituation,
  onOpenQuickHelp,
  speech,
}: ResultViewProps) {
  const result = evaluateChecklist(situation, answers);
  const levelStyle = getLevelStyles(result.level);
  const LevelIcon = levelStyle.Icon;

  const prudentSteps = [
    {
      title: 'No pulses enlaces ni descargues archivos',
      detail:
        'Si el mensaje o aviso trae un enlace o archivo que no esperabas, no lo abras ni instales nada.',
    },
    {
      title: 'No compartas contraseñas ni códigos',
      detail:
        'Nunca des claves, el PIN de tu tarjeta ni códigos que lleguen por SMS, aunque quien te escriba diga ser de tu banco.',
    },
    {
      title: 'Comprueba por un canal oficial que busques tú',
      detail:
        'Cierra el mensaje o cuelga la llamada. Busca por tu cuenta el teléfono oficial de la entidad (por ejemplo, detrás de tu tarjeta) o entra en su web oficial.',
    },
    {
      title: `Consejo para «${situation.title}»`,
      detail: situation.specificAdvice,
    },
  ];

  const alreadyActedSteps = [
    'Si diste los datos de tu tarjeta o cuenta, llama enseguida al teléfono oficial que aparece detrás de tu tarjeta bancaria para bloquearla.',
    'Si escribiste una contraseña, cámbiala cuanto antes entrando tú directamente en la aplicación o web oficial.',
    'No borres el mensaje ni los correos: haz una captura de pantalla por si necesitas pedir ayuda o poner una denuncia.',
  ];

  const signalsSpeech =
    result.markedSignals.length > 0
      ? `Señales que has marcado: ${result.markedSignals
          .map(
            (s) =>
              `${s.question.cautionTitle}, donde respondiste ${
                s.answer === 'si' ? 'Sí' : 'No estoy seguro'
              }. ${s.question.cautionReason}`
          )
          .join(' ')}`
      : 'No has marcado señales directas ni dudas.';

  const fullResultSpeech = `${levelStyle.label}. ${result.headline}. ${result.summary} ${result.limitsNote} ${signalsSpeech} Pasos prudentes recomendados: ${prudentSteps
    .map((step, i) => `Paso ${i + 1}: ${step.title}. ${step.detail}`)
    .join(' ')} Si ya has respondido o dado algún dato: ${alreadyActedSteps.join(
    ' '
  )} Si estás en España, puedes llamar gratis al 017 de INCIBE de 8 de la mañana a 11 de la noche, o consultar su página web oficial.`;

  return (
    <div className="space-y-8">
      <section
        className={`border-2 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5 ${levelStyle.container}`}
        aria-labelledby="resultado-titulo"
      >
        <div className="flex items-start gap-4">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${levelStyle.iconBox}`}
          >
            <LevelIcon className="w-8 h-8" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 min-w-0">
            <p className={`text-base sm:text-lg font-extrabold ${levelStyle.labelClass}`}>
              {levelStyle.label} · {situation.title}
            </p>
            <h1
              id="resultado-titulo"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight"
            >
              {result.headline}
            </h1>
          </div>
        </div>

        <p className="text-lg sm:text-xl text-slate-800 leading-relaxed">
          {result.summary}
        </p>

        <div className="space-y-3">
          <SpeakButton
            isSupported={speech.isSupported}
            isActive={speech.speakingId === 'result-full'}
            label="Escuchar resultado y consejos"
            variant="primary"
            onClick={() => speech.speak(fullResultSpeech, 'result-full')}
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

        <div className="bg-white border-2 border-slate-300 rounded-2xl p-4 sm:p-5 flex items-start gap-3">
          <Info className="w-6 h-6 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
            {result.limitsNote}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <section className="bg-white border-2 border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5 shadow-xs">
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-slate-900">
                Cómo se ha calculado esta orientación
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                {result.ruleExplanation}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="border-2 border-blue-200 rounded-xl p-3.5 text-center bg-blue-50">
                <span className="block font-display text-2xl sm:text-3xl font-extrabold text-blue-950 tabular-nums">
                  {result.yesCount}
                </span>
                <span className="block text-sm sm:text-base font-bold text-blue-900 mt-0.5">
                  Sí
                </span>
              </div>
              <div className="border-2 border-amber-200 rounded-xl p-3.5 text-center bg-amber-50">
                <span className="block font-display text-2xl sm:text-3xl font-extrabold text-amber-950 tabular-nums">
                  {result.unsureCount}
                </span>
                <span className="block text-sm sm:text-base font-bold text-amber-900 mt-0.5">
                  Con dudas
                </span>
              </div>
              <div className="border-2 border-emerald-200 rounded-xl p-3.5 text-center bg-emerald-50">
                <span className="block font-display text-2xl sm:text-3xl font-extrabold text-emerald-950 tabular-nums">
                  {result.noCount}
                </span>
                <span className="block text-sm sm:text-base font-bold text-emerald-900 mt-0.5">
                  No
                </span>
              </div>
            </div>
          </section>

          <section className="bg-white border-2 border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5 shadow-xs">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Señales que has marcado
            </h2>

            {result.markedSignals.length === 0 ? (
              <p className="text-lg text-slate-700 leading-relaxed">
                Has respondido «No» a todas las preguntas de esta lista. Recuerda igualmente que
                nunca debes compartir claves ni pulsar enlaces si algo te hace desconfiar.
              </p>
            ) : (
              <ul className="divide-y divide-slate-200">
                {result.markedSignals.map(({question, answer}) => (
                  <li key={question.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-start gap-3.5">
                      {answer === 'si' ? (
                        <span className="w-10 h-10 rounded-xl bg-red-100 border border-red-300 text-red-700 flex items-center justify-center shrink-0 mt-0.5">
                          <AlertTriangle className="w-6 h-6" aria-hidden="true" />
                        </span>
                      ) : (
                        <span className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                          <HelpCircle className="w-6 h-6" aria-hidden="true" />
                        </span>
                      )}
                      <div className="space-y-1">
                        <p className="text-sm sm:text-base font-bold text-slate-700">
                          {answer === 'si'
                            ? 'Marcaste «Sí» · Señal de cautela'
                            : 'Marcaste «No estoy seguro» · Punto por aclarar'}
                        </p>
                        <h3 className="text-xl font-bold text-slate-900 leading-snug">
                          {question.cautionTitle}
                        </h3>
                        <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                          {question.cautionReason}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="bg-rose-50 border-2 border-rose-300 rounded-2xl p-6 sm:p-7 space-y-4 shadow-xs">
            <div className="flex items-start gap-3.5">
              <span className="w-11 h-11 rounded-xl bg-rose-700 text-white flex items-center justify-center shrink-0 mt-0.5">
                <ShieldAlert className="w-6 h-6" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  ¿Y si ya has respondido o dado algún dato?
                </h2>
                <p className="text-base sm:text-lg text-slate-800">
                  Mantén la calma. Actuar rápido ayuda mucho:
                </p>
              </div>
            </div>

            <ul className="space-y-3 text-base sm:text-lg text-slate-800 leading-relaxed">
              {alreadyActedSteps.map((item, idx) => (
                <li
                  key={item}
                  className="bg-white border border-rose-200 rounded-xl p-4 flex items-start gap-3"
                >
                  <span className="font-display font-extrabold text-rose-800 tabular-nums shrink-0">
                    {idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <section className="bg-white border-2 border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5 shadow-xs">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Qué pasos prudentes seguir
            </h2>

            <ol className="space-y-4">
              {prudentSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="flex items-start gap-3.5 pb-4 border-b border-slate-200 last:border-b-0 last:pb-0"
                >
                  <span
                    className="w-9 h-9 rounded-xl bg-blue-700 text-white font-display font-extrabold text-lg flex items-center justify-center shrink-0 tabular-nums mt-0.5"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="bg-gradient-to-br from-emerald-800 to-teal-800 text-white border-2 border-emerald-950 rounded-2xl p-6 sm:p-7 space-y-4 shadow-sm">
            <h2 className="text-2xl font-extrabold text-white">
              Ayuda oficial y gratuita (INCIBE)
            </h2>
            <p className="text-base sm:text-lg text-emerald-50 leading-relaxed">
              Servicio público y confidencial en España. Atiende todos los días de{' '}
              <strong>8:00 a 23:00</strong> (hora peninsular).
            </p>

            <div className="space-y-3">
              <a
                href="tel:017"
                className="w-full min-h-[58px] px-5 py-3.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-lg inline-flex items-center justify-center gap-2.5 hover:bg-amber-300 transition-colors shadow-xs"
              >
                <PhoneCall className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Llamar gratis al 017 (España)</span>
              </a>

              <a
                href="https://www.incibe.es/linea-de-ayuda-en-ciberseguridad"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[56px] px-5 py-3.5 rounded-xl bg-white text-emerald-950 font-extrabold text-lg inline-flex items-center justify-center gap-2.5 hover:bg-emerald-50 transition-colors shadow-xs"
              >
                <span>Abrir web oficial de INCIBE</span>
                <ExternalLink className="w-5 h-5 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
              Si consultas desde fuera de España, el 017 no suele funcionar: usa la web oficial, su
              WhatsApp (+34 900 116 117) o el servicio de ayuda de tu país.
            </p>
          </section>

          <div className="space-y-3">
            <button
              type="button"
              onClick={onRestartAll}
              className="w-full min-h-[60px] px-6 py-4 rounded-2xl bg-blue-700 text-white font-display font-extrabold text-lg sm:text-xl inline-flex items-center justify-center gap-3 hover:bg-blue-800 transition-colors cursor-pointer shadow-xs"
            >
              <RotateCcw className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Borrar respuestas y revisar otra situación</span>
            </button>

            <button
              type="button"
              onClick={onRepeatSituation}
              className="w-full min-h-[54px] px-6 py-3.5 rounded-2xl border-2 border-slate-400 bg-white text-slate-900 font-bold text-base sm:text-lg hover:border-blue-700 hover:bg-blue-50 transition-colors cursor-pointer"
            >
              Repetir esta comprobación desde el principio
            </button>

            <button
              type="button"
              onClick={onOpenQuickHelp}
              className="w-full min-h-[54px] px-6 py-3.5 rounded-2xl border-2 border-amber-400 bg-amber-50 text-slate-900 font-bold text-base sm:text-lg hover:border-amber-600 hover:bg-amber-100 transition-colors cursor-pointer"
            >
              Ver consultas rápidas sobre otras estafas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
