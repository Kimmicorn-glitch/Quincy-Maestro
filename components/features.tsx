const features = [
  {
    title: "AI Playlist Reasoning",
    desc: "Mood, tempo, and intent transformed into structured sets with BPM progression."
  },
  {
    title: "Voice Companion",
    desc: "Speak naturally through browser voice input and receive intelligent spoken guidance."
  },
  {
    title: "Subscription Intelligence",
    desc: "Free, Maestro, and Platinum Maestro tiers with secure Stripe billing in ZAR."
  },
  {
    title: "Secure DJ Portal",
    desc: "OAuth + credentials login, guarded APIs, usage metrics, and role-based access."
  }
];

export function Features() {
  return (
    <section id="features" className="mx-auto grid max-w-6xl gap-4 px-6 pb-20 md:grid-cols-2">
      {features.map((item) => (
        <div key={item.title} className="glass rounded-2xl p-6 transition duration-300 hover:border-gold/40">
          <h3 className="font-display text-2xl text-platinum">{item.title}</h3>
          <p className="mt-2 text-sm text-platinum/75">{item.desc}</p>
        </div>
      ))}
    </section>
  );
}
