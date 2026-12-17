import {useCallback, useEffect, useMemo, useRef, useState} from 'react';

export type SpeechSpeed = 'normal' | 'slow';

export interface VoiceOption {
  voiceURI: string;
  name: string;
  lang: string;
  label: string;
}

interface UseSpeechReturn {
  isSupported: boolean;
  isSpeaking: boolean;
  speakingId: string | null;
  speed: SpeechSpeed;
  setSpeed: (speed: SpeechSpeed) => void;
  spanishVoices: VoiceOption[];
  selectedVoiceURI: string | null;
  setSelectedVoiceURI: (uri: string) => void;
  speak: (text: string, id: string) => void;
  stop: () => void;
}

function scoreSpanishVoice(voice: SpeechSynthesisVoice): number {
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('es')) return -1;

  const name = voice.name.toLowerCase();
  let score = 0;

  if (lang === 'es-es') score += 25;
  else if (lang === 'es-419' || lang === 'es-us' || lang === 'es-mx') score += 12;
  else score += 10;

  if (
    name.includes('natural') ||
    name.includes('neural') ||
    name.includes('online') ||
    name.includes('enhanced') ||
    name.includes('premium') ||
    name.includes('siri')
  ) {
    score += 60;
  }

  if (name.includes('google')) score += 40;
  if (name.includes('microsoft')) score += 25;
  if (
    name.includes('helena') ||
    name.includes('laura') ||
    name.includes('elvira') ||
    name.includes('alvaro') ||
    name.includes('álvaro') ||
    name.includes('lucia') ||
    name.includes('lucía') ||
    name.includes('monica') ||
    name.includes('mónica') ||
    name.includes('jorge') ||
    name.includes('pablo')
  ) {
    score += 20;
  }

  if (voice.localService && !name.includes('espeak')) {
    score += 5;
  }

  if (name.includes('espeak') || name.includes('compact')) {
    score -= 50;
  }

  return score;
}

function formatVoiceLabel(voice: SpeechSynthesisVoice, index: number): string {
  const cleanName = voice.name
    .replace(/Microsoft\s+/i, '')
    .replace(/Google\s+/i, '')
    .replace(/\s*\(Natural\)/i, ' · Natural')
    .replace(/\s*Online\s*\(Natural\)/i, ' · Natural')
    .trim();

  if (!cleanName) {
    return `Voz en español ${index + 1}`;
  }
  return cleanName;
}

function splitIntoClearSentences(text: string): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];

  const sentences: string[] = [];
  let start = 0;

  for (let i = 0; i < normalized.length; i += 1) {
    const ch = normalized[i];
    const next = normalized[i + 1];
    if ((ch === '.' || ch === '!' || ch === '?') && (next === ' ' || next === undefined)) {
      const piece = normalized.slice(start, i + 1).trim();
      if (piece) sentences.push(piece);
      start = i + 1;
    }
  }

  const tail = normalized.slice(start).trim();
  if (tail) {
    sentences.push(tail);
  }

  return sentences.length > 0 ? sentences : [normalized];
}

export function useSpeech(): UseSpeechReturn {
  const [isSupported] = useState<boolean>(() => {
    return (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined'
    );
  });

  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURIState] = useState<string | null>(null);
  const [speed, setSpeedState] = useState<SpeechSpeed>('normal');
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const sessionRef = useRef<number>(0);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const playbackRef = useRef<{
    id: string;
    sentences: string[];
    index: number;
  } | null>(null);

  useEffect(() => {
    if (!isSupported) return;

    const loadVoices = () => {
      try {
        const available = window.speechSynthesis.getVoices();
        if (available.length > 0) {
          setVoices(available);
        }
      } catch {
        // Ignore browser voice enumeration errors
      }
    };

    loadVoices();

    const synth = window.speechSynthesis;
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', loadVoices);
      return () => {
        synth.removeEventListener('voiceschanged', loadVoices);
      };
    }

    synth.onvoiceschanged = loadVoices;
    return () => {
      synth.onvoiceschanged = null;
    };
  }, [isSupported]);

  const rankedSpanishVoices = useMemo(() => {
    return voices
      .map((voice) => ({voice, score: scoreSpanishVoice(voice)}))
      .filter((item) => item.score >= 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.voice);
  }, [voices]);

  const spanishVoices: VoiceOption[] = useMemo(() => {
    return rankedSpanishVoices.slice(0, 6).map((voice, index) => ({
      voiceURI: voice.voiceURI,
      name: voice.name,
      lang: voice.lang,
      label: formatVoiceLabel(voice, index),
    }));
  }, [rankedSpanishVoices]);

  const effectiveVoice = useMemo(() => {
    if (rankedSpanishVoices.length === 0) return null;
    if (selectedVoiceURI) {
      const chosen = rankedSpanishVoices.find(
        (v) => v.voiceURI === selectedVoiceURI
      );
      if (chosen) return chosen;
    }
    return rankedSpanishVoices[0];
  }, [rankedSpanishVoices, selectedVoiceURI]);

  const effectiveVoiceURI = effectiveVoice?.voiceURI ?? null;

  const stop = useCallback(() => {
    sessionRef.current += 1;
    playbackRef.current = null;
    activeUtteranceRef.current = null;
    if (!isSupported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancellation errors
    }
    setSpeakingId(null);
  }, [isSupported]);

  // Stop speech automatically if the user switches tabs, minimizes, or locks their screen
  useEffect(() => {
    if (!isSupported) return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        stop();
      }
    };

    const handlePageHide = () => {
      stop();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [isSupported, stop]);

  const startQueueFromIndex = useCallback(
    (
      id: string,
      sentences: string[],
      startIndex: number,
      targetSpeed: SpeechSpeed,
      targetVoice: SpeechSynthesisVoice | null
    ) => {
      if (!isSupported || sentences.length === 0) return;

      sessionRef.current += 1;
      const currentSession = sessionRef.current;

      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }

      const rateValue = targetSpeed === 'slow' ? 0.76 : 0.91;
      setSpeakingId(id);

      const speakNext = (index: number) => {
        if (sessionRef.current !== currentSession) return;
        if (index >= sentences.length) {
          playbackRef.current = null;
          activeUtteranceRef.current = null;
          setSpeakingId((curr) => (curr === id ? null : curr));
          return;
        }

        playbackRef.current = {id, sentences, index};

        const utterance = new SpeechSynthesisUtterance(sentences[index]);
        utterance.lang = targetVoice?.lang || 'es-ES';
        utterance.rate = rateValue;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        if (targetVoice) {
          utterance.voice = targetVoice;
        }

        utterance.onend = () => {
          if (sessionRef.current !== currentSession) return;
          speakNext(index + 1);
        };

        utterance.onerror = () => {
          if (sessionRef.current !== currentSession) return;
          playbackRef.current = null;
          activeUtteranceRef.current = null;
          setSpeakingId((curr) => (curr === id ? null : curr));
        };

        activeUtteranceRef.current = utterance;

        try {
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
          window.speechSynthesis.speak(utterance);
        } catch {
          playbackRef.current = null;
          activeUtteranceRef.current = null;
          setSpeakingId(null);
        }
      };

      window.setTimeout(() => {
        if (sessionRef.current !== currentSession) return;
        speakNext(startIndex);
      }, 30);
    },
    [isSupported]
  );

  const speak = useCallback(
    (text: string, id: string) => {
      if (!isSupported) return;

      if (speakingId === id) {
        stop();
        return;
      }

      const sentences = splitIntoClearSentences(text);
      startQueueFromIndex(id, sentences, 0, speed, effectiveVoice);
    },
    [effectiveVoice, isSupported, speakingId, speed, startQueueFromIndex, stop]
  );

  const setSpeed = useCallback(
    (nextSpeed: SpeechSpeed) => {
      setSpeedState(nextSpeed);
      if (playbackRef.current && speakingId) {
        const {id, sentences, index} = playbackRef.current;
        startQueueFromIndex(id, sentences, index, nextSpeed, effectiveVoice);
      }
    },
    [effectiveVoice, speakingId, startQueueFromIndex]
  );

  const setSelectedVoiceURI = useCallback(
    (uri: string) => {
      setSelectedVoiceURIState(uri);
      if (playbackRef.current && speakingId) {
        const {id, sentences, index} = playbackRef.current;
        const nextVoice =
          rankedSpanishVoices.find((v) => v.voiceURI === uri) ?? effectiveVoice;
        startQueueFromIndex(id, sentences, index, speed, nextVoice);
      }
    },
    [effectiveVoice, rankedSpanishVoices, speakingId, speed, startQueueFromIndex]
  );

  useEffect(() => {
    return () => {
      sessionRef.current += 1;
      playbackRef.current = null;
      activeUtteranceRef.current = null;
      if (isSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, [isSupported]);

  return {
    isSupported,
    isSpeaking: speakingId !== null,
    speakingId,
    speed,
    setSpeed,
    spanishVoices,
    selectedVoiceURI: effectiveVoiceURI,
    setSelectedVoiceURI,
    speak,
    stop,
  };
}
