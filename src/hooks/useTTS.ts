import { useCallback, useEffect, useRef, useState } from 'react';
import { detectLanguage, pickBestVoice, sanitizeForSpeech } from '../utils/ttsSanitizer';

export type TTSStatus = 'idle' | 'speaking' | 'paused';

export interface UseTTSReturn {
  supported: boolean;
  status: TTSStatus;
  activeId: string | null;
  speak: (id: string, rawText: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

export function useTTS(): UseTTSReturn {
  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  const [status, setStatus] = useState<TTSStatus>('idle');
  const [activeId, setActiveId] = useState<string | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const loadVoices = () => {
      voicesRef.current = synth.getVoices();
    };
    loadVoices();
    synth.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      synth.removeEventListener?.('voiceschanged', loadVoices);
      synth.cancel();
    };
  }, [supported]);

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setStatus('idle');
    setActiveId(null);
  }, [supported]);

  const pause = useCallback(() => {
    if (!supported) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setStatus('paused');
    }
  }, [supported]);

  const resume = useCallback(() => {
    if (!supported) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setStatus('speaking');
    }
  }, [supported]);

  const speak = useCallback(
    (id: string, rawText: string) => {
      if (!supported) return;
      const synth = window.speechSynthesis;
      synth.cancel();

      const cleanText = sanitizeForSpeech(rawText);
      if (!cleanText) return;

      const lang = detectLanguage(cleanText);
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = lang;
      utterance.rate = 0.98;
      utterance.pitch = 1.0;

      const voice = pickBestVoice(voicesRef.current, lang);
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onstart = () => {
        setStatus('speaking');
        setActiveId(id);
      };
      utterance.onpause = () => {
        setStatus('paused');
      };
      utterance.onresume = () => {
        setStatus('speaking');
      };
      utterance.onend = () => {
        setStatus('idle');
        setActiveId(null);
      };
      utterance.onerror = () => {
        setStatus('idle');
        setActiveId(null);
      };

      setActiveId(id);
      setStatus('speaking');
      synth.speak(utterance);
    },
    [supported]
  );

  return { supported, status, activeId, speak, pause, resume, stop };
}
