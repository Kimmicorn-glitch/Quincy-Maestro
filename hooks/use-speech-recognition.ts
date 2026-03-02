"use client";

import { useEffect, useRef, useState } from "react";

type SpeechRecognitionType = {
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  continuous: boolean;
  lang: string;
  interimResults: boolean;
};

type SpeechRecognitionEvent = {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
    length: number;
  };
};

declare global {
  interface Window {
    webkitSpeechRecognition?: new () => SpeechRecognitionType;
    SpeechRecognition?: new () => SpeechRecognitionType;
  }
}

export function useSpeechRecognition() {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionType | null>(null);

  useEffect(() => {
    const Impl = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (Impl) {
      const recognition = new Impl();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = "en-US";
      recognitionRef.current = recognition;
      setSupported(true);
    }
  }, []);

  function start(onTranscript: (text: string) => void) {
    if (!recognitionRef.current) return;
    recognitionRef.current.onresult = (event) => {
      const result = event.results[event.results.length - 1]?.[0]?.transcript;
      if (result) onTranscript(result);
    };
    recognitionRef.current.onerror = () => {
      setListening(false);
    };
    recognitionRef.current.start();
    setListening(true);
  }

  function stop() {
    recognitionRef.current?.stop();
    setListening(false);
  }

  return { supported, listening, start, stop };
}
