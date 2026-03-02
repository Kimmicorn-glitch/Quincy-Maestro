"use client";

type Props = {
  value: string;
  onChange: (mood: string) => void;
};

const moods = ["Lounge", "Afro House", "Soulful", "Uplifting", "Late Night", "Sunset Deep"];

export function MoodSelector({ value, onChange }: Props) {
  return (
    <div>
      <label className="mb-3 block text-sm text-platinum/70">Mood</label>
      <div className="flex flex-wrap gap-2">
        {moods.map((mood) => (
          <button
            key={mood}
            type="button"
            onClick={() => onChange(mood)}
            className={`rounded-full border px-3 py-1.5 text-xs transition ${
              value === mood
                ? "border-gold bg-gold/25 text-gold"
                : "border-platinum/20 bg-white/5 text-platinum/70 hover:border-platinum/45"
            }`}
          >
            {mood}
          </button>
        ))}
      </div>
    </div>
  );
}
