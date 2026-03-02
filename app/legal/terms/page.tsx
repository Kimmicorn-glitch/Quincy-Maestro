export const metadata = {
  title: "Terms of Service | Quincy Maestro AI"
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <div className="glass rounded-2xl p-8">
        <h1 className="font-display text-4xl">Terms of Service</h1>
        <p className="mt-4 text-sm text-platinum/75">
          By using Quincy Maestro AI, you agree to lawful and responsible use of the platform. Subscription services
          renew per Stripe billing cycles unless canceled in your billing portal. Abuse, scraping, and malicious use
          of APIs may result in account suspension.
        </p>
      </div>
    </section>
  );
}
