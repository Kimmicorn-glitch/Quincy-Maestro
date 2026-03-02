"use client";

import { useState } from "react";
import { useSpeechRecognition } from "@/hooks/use-speech-recognition";
import { useTextToSpeech } from "@/hooks/use-text-to-speech";
import { Button } from "@/components/ui/button";

export function VoiceAssistant() {
  const { supported, listening, start, stop } = useSpeechRecognition();
  const { speak, speaking } = useTextToSpeech();
  const [transcript, setTranscript] = useState("");
  const [reply, setReply] = useState("");

  async function askAssistant(text: string) {
    const res = await fetch("/api/voice/reply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transcript: text })
    });

    const data = (await res.json()) as { reply?: string; error?: string };
    if (data.reply) {
      setReply(data.reply);
      speak(data.reply);
    }
  }

  if (!supported) {
    return <div className="glass-soft rounded-2xl p-5 text-sm text-platinum/60">Voice recognition not supported in this browser.</div>;
  }

  return (
    <div className="glass-soft rounded-2xl p-5">
      <h3 className="font-display text-2xl">AI Voice Companion</h3>
      <p className="mt-1 text-sm text-platinum/65">Speak your desired vibe and let Quincy Maestro AI refine your set direction.</p>

      <div className="mt-4 flex flex-wrap gap-3">
        <Button
          onClick={() => {
            if (listening) {
              stop();
              return;
            }
            start((text) => {
              setTranscript(text);
              askAssistant(text);
            });
          }}
        >
          {listening ? "Stop Listening" : "Start Voice Input"}
        </Button>
      </div>

      <div className="mt-4 space-y-2 text-sm">
        <p className="text-platinum/75">Transcript: {transcript || "-"}</p>
        <p className="text-gold/90">Assistant: {reply || "-"}</p>
        <p className="text-xs text-platinum/50">Speech output: {speaking ? "Speaking" : "Idle"}</p>
      </div>
    </div>
  );
}
