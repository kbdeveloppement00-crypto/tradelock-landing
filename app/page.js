import EmailCapture from "@/components/EmailCapture";
import FAQListItem from "@/components/FAQListItem";
import AccountCalculator from "@/components/AccountCalculator";

export const metadata = {
  title: "TradeLock — Tes règles. Immuables.",
  description:
    "TradeLock rend tes règles de trading immuables. Tu les définis une fois. Tu ne peux plus les modifier. Même sous pression.",
};

const beforeAfterItems = [
  {
    before: '"Juste un trade de plus" — tu casses ta limite du jour',
    after: "Au 3ème trade, le compte se bloque. Automatiquement.",
  },
  {
    before: "Tu perds 600$ alors que ta règle était 500$",
    after: "À -500$, la séance s'arrête. Point.",
  },
  {
    before: "Tu re-trades 10 minutes après un stop, sur un coup de tête",
    after: "Si le cooldown n'est pas écoulé, la position est liquidée.",
  },
  {
    before: "Tu révises tes règles après une mauvaise journée",
    after: "Impossible. Tes règles sont immuables. Même pour toi.",
  },
  {
    before: "Compte cramé, frustré, tu rachètes un challenge.",
    after: "Tu reviens avec un compte encore en vie.",
  },
];

const starterFeatures = [
  "3 règles maximum",
  "1 compte Tradovate",
  "Surveillance temps réel",
  "Blocage automatique",
];

const proFeatures = [
  "Règles illimitées",
  "Comptes illimités",
  "Surveillance temps réel",
  "Blocage automatique",
  "Accès prioritaire au support",
];

const faqs = [
  {
    question: "Comment ça fonctionne concrètement ?",
    answer:
      "TradeLock se connecte à ton compte Tradovate via leur API officielle. Tu définis tes règles une fois — max trades par jour, drawdown journalier, cooldown entre deux trades. Ensuite, TradeLock surveille ton compte en temps réel. Dès qu'une règle est franchie, il bloque ou liquide automatiquement. Aucune action de ta part requise.",
  },
  {
    question: "Et si je veux modifier mes règles après coup ?",
    answer:
      "Tu ne peux pas. C'est précisément le principe. Si tu pouvais les changer sous pression, l'outil ne servirait à rien. C'est ce qui le différencie d'une simple alerte que tu vas ignorer.",
  },
  {
    question: "Avec quelles plateformes ça fonctionne ?",
    answer:
      "TradeLock fonctionne avec Tradovate comme broker d'exécution. Peu importe depuis où tu envoies tes ordres — TradingView, NinjaTrader, Tradovate Trader — tout passe par Tradovate. TradeLock surveille à ce niveau.",
  },
  {
    question: "Le produit est disponible maintenant ?",
    answer:
      "Non, TradeLock est en cours de développement. Inscris ton email pour être parmi les premiers à y accéder et bénéficier d'un tarif de lancement.",
  },
  {
    question: "250€/an, c'est pas trop cher ?",
    answer:
      "Moins qu'un compte funded. Moins qu'une seule mauvaise séance. Et bien moins que les pertes accumulées à force de casser tes règles. Si TradeLock t'évite un seul dérapage dans l'année, il s'est remboursé.",
  },
];

const LockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="size-5"
  >
    <path
      fillRule="evenodd"
      d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z"
      clipRule="evenodd"
    />
  </svg>
);

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="text-green-600 size-4 shrink-0 mt-0.5"
  >
    <path
      fillRule="evenodd"
      d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
      clipRule="evenodd"
    />
  </svg>
);

const XIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="text-red-400 size-4 shrink-0 mt-0.5"
  >
    <path d="M5.28 4.22a.75.75 0 0 0-1.06 1.06L6.94 8l-2.72 2.72a.75.75 0 1 0 1.06 1.06L8 9.06l2.72 2.72a.75.75 0 1 0 1.06-1.06L9.06 8l2.72-2.72a.75.75 0 0 0-1.06-1.06L8 6.94 5.28 4.22Z" />
  </svg>
);

export default function Home() {
  return (
    <main>
      {/* HEADER */}
      <section className="bg-base-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex justify-between items-center px-8 py-3">
          <div className="flex items-center gap-2 font-bold text-lg">
            <LockIcon />
            TradeLock
          </div>
          <div className="space-x-6 max-md:hidden text-sm">
            <a className="link link-hover" href="#pricing">
              Pricing
            </a>
            <a className="link link-hover" href="#faq">
              FAQ
            </a>
          </div>
          <a href="#hero" className="btn btn-primary btn-sm">
            Rejoindre la liste
          </a>
        </div>
      </section>

      {/* HERO */}
      <section id="hero" className="bg-neutral text-neutral-content py-20 px-8">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-16 items-center">

          {/* Left: text + CTA + social proof */}
          <div className="flex-1">
<h1 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
              Arrête de te faire confiance.
              <br />
              TradeLock s'en charge.
            </h1>
            <p className="opacity-75 text-lg mb-8 leading-relaxed max-w-lg">
              Tu fixes tes règles. TradeLock les verrouille.{" "}
              <strong className="text-white">Même toi tu ne peux plus les changer.</strong>
            </p>
            <EmailCapture className="mb-4" />
            <p className="text-sm opacity-40 mb-8">Accès prioritaire. Pas de spam.</p>

            {/* Social proof */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["bg-blue-400", "bg-emerald-400", "bg-violet-400", "bg-orange-400", "bg-rose-400"].map(
                  (color, i) => (
                    <div
                      key={i}
                      className={`w-8 h-8 rounded-full ${color} border-2 border-neutral`}
                    />
                  )
                )}
              </div>
              <p className="text-sm opacity-60">
                Sois parmi les premiers traders à y accéder
              </p>
            </div>
          </div>

          {/* Right: app mockup */}
          <div className="flex-1 w-full lg:max-w-sm">
            <div className="bg-white rounded-2xl shadow-2xl p-6 text-base-content">

              {/* Dashboard header */}
              <div className="flex justify-between items-center mb-5 pb-4 border-b border-base-200">
                <div>
                  <p className="text-xs opacity-40 mb-0.5">Compte Tradovate</p>
                  <p className="font-bold text-sm">#TRD-28491</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-green-600 bg-green-50 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Surveillance active
                </div>
              </div>

              {/* Rules */}
              <p className="text-xs uppercase font-semibold opacity-40 mb-3 tracking-widest">
                Mes règles
              </p>
              <div className="space-y-3">

                <div className="bg-base-200 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-semibold">Max trades / jour</p>
                    <span className="text-xs bg-neutral text-neutral-content px-2 py-0.5 rounded-full font-medium">
                      Lockée
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-base-300 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full w-2/3" />
                    </div>
                    <span className="text-sm font-bold tabular-nums">2 / 3</span>
                  </div>
                </div>

                <div className="bg-base-200 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-semibold">Drawdown journalier</p>
                    <span className="text-xs bg-neutral text-neutral-content px-2 py-0.5 rounded-full font-medium">
                      Lockée
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-base-300 rounded-full overflow-hidden">
                      <div className="h-full bg-warning rounded-full" style={{ width: "68%" }} />
                    </div>
                    <span className="text-sm font-bold tabular-nums">-$342 / -$500</span>
                  </div>
                </div>

                <div className="bg-base-200 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-semibold">Cooldown</p>
                    <span className="text-xs bg-neutral text-neutral-content px-2 py-0.5 rounded-full font-medium">
                      Lockée
                    </span>
                  </div>
                  <p className="text-xs opacity-60">
                    Prochain trade dans{" "}
                    <strong className="opacity-100">18 min</strong>
                  </p>
                </div>

              </div>

              {/* Lock footer */}
              <div className="mt-4 bg-base-200 rounded-xl p-3 flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-4 opacity-50 shrink-0"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z"
                    clipRule="evenodd"
                  />
                </svg>
                <p className="text-xs font-semibold opacity-60">
                  Règles immuables — impossibles à modifier
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-28 px-8 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-3">
            Ce n'est pas toi le problème.
          </h2>
          <p className="text-xl opacity-60">C'est ton cerveau.</p>
        </div>

        {/* Brain dopamine loop */}
        <div className="mb-12 max-w-2xl mx-auto">
          <img
            src="/brain-loop.png"
            alt="Le cycle dopamine du trader — Opportunité, Émotions, Regret"
            className="w-full rounded-3xl"
          />
          <p className="text-center text-sm opacity-60 leading-relaxed mt-3">
            Ce cycle se répète. Pas parce que tu es mauvais trader.
            <br />
            Parce que ton cerveau est câblé pour chercher la dopamine — et que
            l'émotion bat la logique, à chaque fois.
          </p>
        </div>

        {/* Before / After */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-red-50 rounded-2xl p-8">
            <p className="font-bold text-red-700 mb-6">Sans TradeLock</p>
            <ul className="space-y-4">
              {beforeAfterItems.map((item) => (
                <li key={item.before} className="flex gap-3 items-start">
                  <XIcon />
                  <span className="text-sm opacity-80">{item.before}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-green-50 rounded-2xl p-8">
            <p className="font-bold text-green-700 mb-6">Avec TradeLock</p>
            <ul className="space-y-4">
              {beforeAfterItems.map((item) => (
                <li key={item.after} className="flex gap-3 items-start">
                  <CheckIcon />
                  <span className="text-sm opacity-80">{item.after}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-base-200 py-28 px-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm uppercase font-semibold text-center text-primary mb-4 tracking-widest">
            Comment ça marche
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-16 text-center">
            Simple. Immuable. Automatique.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                number: "01",
                title: "Tu définis tes règles",
                desc: "Max trades/jour, drawdown journalier, cooldown entre deux trades. Une seule fois. C'est tout.",
              },
              {
                number: "02",
                title: "TradeLock surveille",
                desc: "Connexion temps réel à ton compte Tradovate. Chaque trade exécuté est analysé instantanément.",
              },
              {
                number: "03",
                title: "Blocage automatique",
                desc: "Dès qu'une limite est atteinte, ton compte est bloqué. Tu ne peux pas passer outre.",
              },
            ].map((step) => (
              <div key={step.number} className="bg-base-100 rounded-2xl p-8">
                <p className="text-4xl font-black text-primary opacity-30 mb-4">
                  {step.number}
                </p>
                <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                <p className="opacity-60 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-28 px-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm uppercase font-semibold text-center text-primary mb-4 tracking-widest">
            Pricing
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-3 text-center">
            Moins qu'un mauvais trade.
          </h2>
          <p className="text-center opacity-50 mb-16">
            Soit même pas le prix d'un compte funded.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {/* Starter */}
            <div className="border border-base-300 rounded-3xl p-8 space-y-6">
              <div>
                <p className="font-bold text-lg mb-2">Starter</p>
                <div className="flex gap-2 items-baseline">
                  <span className="text-4xl font-black">99€</span>
                  <span className="text-sm font-medium opacity-50">/an</span>
                </div>
              </div>
              <ul className="space-y-3">
                {starterFeatures.map((f) => (
                  <li key={f} className="flex gap-2 items-center text-sm">
                    <CheckIcon />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#hero" className="btn btn-outline w-full">
                Rejoindre la liste d'attente
              </a>
            </div>

            {/* Pro */}
            <div className="border-2 border-primary rounded-3xl p-8 space-y-6 relative">
              <div className="badge badge-primary text-xs font-bold absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-3">
                Recommandé
              </div>
              <div>
                <p className="font-bold text-lg mb-2">Pro</p>
                <div className="flex gap-2 items-baseline">
                  <span className="text-4xl font-black">250€</span>
                  <span className="text-sm font-medium opacity-50">/an</span>
                </div>
              </div>
              <ul className="space-y-3">
                {proFeatures.map((f) => (
                  <li key={f} className="flex gap-2 items-center text-sm">
                    <CheckIcon />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#hero" className="btn btn-primary w-full">
                Rejoindre la liste d'attente
              </a>
            </div>
          </div>

          <p className="text-center text-sm opacity-40">
            Lancement prévu prochainement — inscris-toi pour bénéficier d'un
            tarif de lancement.
          </p>
        </div>
      </section>

      <AccountCalculator />

      {/* FAQ */}
      <section id="faq" className="bg-base-200 py-28 px-8">
        <div className="max-w-2xl mx-auto">
          <p className="text-sm uppercase font-semibold text-center text-primary mb-4 tracking-widest">
            FAQ
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-12 text-center">
            Questions fréquentes
          </h2>
          <ul>
            {faqs.map((qa) => (
              <FAQListItem key={qa.question} qa={qa} />
            ))}
          </ul>
        </div>
      </section>

      {/* PRE-FOOTER CTA */}
      <section className="py-28 px-8 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-4">
            Prêt à arrêter de te saborder ?
          </h2>
          <p className="opacity-60 mb-8">
            Rejoins la liste d'attente. On te prévient en premier à l'ouverture.
          </p>
          <EmailCapture />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-base-200 py-8 px-8 text-center text-sm opacity-40">
        <p>© 2026 TradeLock. Tous droits réservés.</p>
      </footer>
    </main>
  );
}
