import { useState, useCallback, useRef, useEffect } from 'react';

interface SpeechOptions {
  rate?: number;
  lang?: 'en-US' | 'en-GB';
  onEnd?: () => void;
}

export function useSpeechSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentText, setCurrentText] = useState<string | null>(null);

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setCurrentText(null);
  }, []);

  const speak = useCallback(
    (text: string, options: SpeechOptions = {}) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();

      const cleanText = text.replace(/\*\*/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = options.lang || 'en-US';
      utterance.rate = options.rate || 0.9;

      const voices = window.speechSynthesis.getVoices();
      const targetLang = options.lang || 'en-US';
      const matchingVoice =
        voices.find((v) => v.lang === targetLang && v.name.toLowerCase().includes('natural')) ||
        voices.find((v) => v.lang === targetLang && v.name.toLowerCase().includes('google')) ||
        voices.find((v) => v.lang === targetLang) ||
        voices.find((v) => v.lang.startsWith('en'));

      if (matchingVoice) {
        utterance.voice = matchingVoice;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        setCurrentText(cleanText);
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        setCurrentText(null);
        options.onEnd?.();
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setCurrentText(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    []
  );

  const speakDialogue = useCallback(
    (lines: { speaker: string; text: string }[], options: SpeechOptions = {}) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      if (!lines.length) return;

      const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'));
      let idx = 0;

      const playNext = () => {
        if (idx >= lines.length) {
          setIsSpeaking(false);
          setCurrentText(null);
          options.onEnd?.();
          return;
        }
        const line = lines[idx];
        const utterance = new SpeechSynthesisUtterance(line.text);
        utterance.lang = options.lang || 'en-GB';
        utterance.rate = options.rate || 0.9;
        if (voices.length > 1) {
          const speakerHash = line.speaker.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
          utterance.voice = voices[speakerHash % voices.length];
        }
        utterance.onstart = () => {
          setIsSpeaking(true);
          setCurrentText(`${line.speaker}: ${line.text}`);
        };
        utterance.onend = () => {
          idx += 1;
          playNext();
        };
        utterance.onerror = () => {
          setIsSpeaking(false);
          setCurrentText(null);
        };
        window.speechSynthesis.speak(utterance);
      };

      playNext();
    },
    []
  );

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return { speak, speakDialogue, stop, isSpeaking, currentText };
}

export function useSpeechRecognition() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  const supported =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  const startListening = useCallback((lang: 'en-US' | 'en-GB' = 'en-US') => {
    if (!supported) {
      setError('Trình duyệt của bạn chưa hỗ trợ nhận diện giọng nói. Hãy dùng Chrome hoặc Edge.');
      return;
    }
    setError(null);
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = lang;
    recognition.interimResults = true;
    recognition.continuous = true;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      let full = '';
      for (let i = 0; i < event.results.length; i++) {
        full += event.results[i][0].transcript + ' ';
      }
      setTranscript(full.trim());
    };
    recognition.onerror = (event: any) => {
      setError(`Lỗi micro: ${event.error}`);
      setIsListening(false);
    };
    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [supported]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setError(null);
  }, []);

  return {
    supported,
    isListening,
    transcript,
    error,
    startListening,
    stopListening,
    resetTranscript,
    setTranscript,
  };
}

export function useAudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  const startRecording = useCallback(async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setSeconds(0);
      timerRef.current = window.setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    } catch {
      setError('Không thể truy cập Microphone. Vui lòng cấp quyền micro trên trình duyệt.');
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsRecording(false);
  }, []);

  const clearRecording = useCallback(() => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setSeconds(0);
  }, [audioUrl]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return { isRecording, audioUrl, seconds, error, startRecording, stopRecording, clearRecording };
}
