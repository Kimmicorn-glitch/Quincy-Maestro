export const metadata = {
  title: "Privacy Policy | Quincy Maestro AI"
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <div className="glass rounded-2xl p-8">
        <h1 className="font-display text-4xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-platinum/75">
          Quincy Maestro AI stores account, subscription, and generated playlist data to provide service functionality.
          Voice input is processed only to generate your requested assistant responses. Payment data is processed by
          Stripe and not stored directly in this application.
        </p>
      </div>
    </section>
  );
}
