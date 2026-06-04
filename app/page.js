import FAQListItem from "@/components/FAQListItem";
import ButtonCheckout from "@/components/ButtonCheckout";
import ButtonCal from "@/components/ButtonCal";
import ModalWaitlist from "@/components/ModalWaitlist";

export const metadata = {
  title: "TradeLock — Tes règles. Immuables.",
  description:
    "TradeLock rend tes règles de trading immuables. Tu les définis une fois. Tu ne peux plus les modifier. Même sous pression.",
};

const beforeAfterItems = [
  {
    before: "Tu crames ton compte alors que tu devais t'arrêter à -500$.",
    after: "À -500$, la séance s'arrête. Automatiquement. Sans exception.",
  },
  {
    before: "Tu modifies tes règles sous pression — juste pour prendre \"un dernier trade\".",
    after: "Impossible de modifier tes règles, même si tu tilt.",
  },
  {
    before: "Tu overtrades, et tu es dégoûté de toi après avoir cramé ton compte.",
    after: "Avec le cooldown, l'overtrade est physiquement impossible.",
  },
];

const features = [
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
      "Simple : tu crées ton compte sur TradeLock, tu renseignes le numéro de ton compte de trading Tradovate, et tu définis tes règles — daily loss, max trades, cooldown, fenêtre horaire. Une fois que tu valides, les règles sont verrouillées jusqu'au dimanche suivant. Impossible de les modifier entre temps, même si tu veux.",
  },
  {
    question: "Avez-vous accès à mes fonds ?",
    answer:
      "Non. TradeLock se connecte uniquement via l'API officielle de Tradovate. On lit les données de tes trades en temps réel pour surveiller tes règles — c'est tout. On n'a aucun accès à ton compte, aucune capacité de déplacer ou retirer des fonds.",
  },
  {
    question: "Et si je veux modifier mes règles après coup ?",
    answer:
      "Tu ne peux pas — c'est précisément le principe. Les règles sont verrouillées jusqu'au dimanche soir. Si tu pouvais les changer sous pression, l'outil ne servirait à rien.",
  },
  {
    question: "Avec quelles plateformes ça fonctionne ?",
    answer:
      "TradeLock fonctionne avec Tradovate comme broker d'exécution. Peu importe d'où tu envoies tes ordres — TradingView, NinjaTrader, Tradovate Trader — tout passe par Tradovate. TradeLock surveille à ce niveau.",
  },
  {
    question: "149,99€/an, c'est pas trop cher ?",
    answer:
      "Moins qu'un compte funded. Moins qu'une seule mauvaise séance. Si TradeLock t'évite un seul dérapage dans l'année, il s'est remboursé. Et si tu trades une stratégie rentable sans faire de payout malgré TradeLock — on te rembourse.",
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
      <section className="bg-white sticky top-0 z-50 border-b border-gray-100">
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
          <ModalWaitlist className="btn-primary btn-sm" />
        </div>
      </section>

      {/* HERO */}
      <section id="hero" className="bg-gradient-to-br from-white to-indigo-50 text-gray-900 py-20 px-8">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-16 items-center">

          {/* Left: text + CTA + social proof */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
              Épuisé de briser tes règles.
              <br />
              <span className="relative inline-block whitespace-nowrap">
                <span className="absolute inset-0 -skew-y-1 rounded bg-blue-600/20" />
                <span className="relative">TradeLock</span>
              </span> met fin au cycle infernal.
            </h1>
            <p className="opacity-75 text-lg mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Tu fixes tes règles. TradeLock les verrouille.{" "}
              <strong className="text-gray-900">Plus personne ne peut y toucher.</strong>
            </p>
            <ButtonCheckout plan="launch" className="btn-primary btn-lg mb-3 w-full sm:w-auto" label="Aidez moi à enfin respecter mes règles" />
            <p className="text-sm opacity-40 mb-8">Paiement sécurisé · Accès prioritaire · 149,99€ pré-vente</p>

            {/* Social proof */}
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <div className="flex -space-x-2">
                {[
                  "https://randomuser.me/api/portraits/men/32.jpg",
                  "https://randomuser.me/api/portraits/women/44.jpg",
                  "https://randomuser.me/api/portraits/men/15.jpg",
                  "https://randomuser.me/api/portraits/women/22.jpg",
                  "https://randomuser.me/api/portraits/men/67.jpg",
                ].map((src, i) => (
                  <img key={i} src={src} alt="trader" className="w-8 h-8 rounded-full border-2 border-indigo-100 object-cover" />
                ))}
              </div>
              <p className="text-sm opacity-60">
                <strong className="text-gray-900">58 bêta testeurs</strong> satisfaits
              </p>
            </div>
          </div>

          {/* Right: app mockup — visible centré sur mobile, à droite sur desktop */}
          <div className="w-full max-w-sm mx-auto lg:mx-0 lg:flex-1 lg:max-w-sm">
            <div className="bg-white rounded-2xl shadow-2xl border border-base-200 overflow-hidden text-base-content">

              {/* Titlebar */}
              <div className="bg-white/40 px-4 py-2.5 flex items-center gap-2 border-b border-base-300">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-400" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400" />
                  <span className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <span className="text-xs font-semibold opacity-40 mx-auto">TradeLock</span>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Actif
                </div>
              </div>

              <div className="flex">
                {/* Sidebar */}
                <div className="w-32 bg-base-100 border-r border-base-200 p-3 shrink-0">
                  <p className="text-xs font-bold opacity-30 uppercase tracking-widest mb-3 px-2">Menu</p>
                  {["Dashboard", "Analytiques", "Règles", "Paramètres"].map((item) => (
                    <div key={item} className={`text-xs px-2 py-1.5 rounded-lg mb-0.5 font-medium ${item === "Règles" ? "bg-primary text-primary-content" : "opacity-40"}`}>
                      {item}
                    </div>
                  ))}
                </div>

                {/* Main panel */}
                <div className="flex-1 p-4">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-xs font-bold">Règles actives</p>
                    <span className="text-xs opacity-40">#TRD-28491</span>
                  </div>
                  <p className="text-xs uppercase font-semibold opacity-30 tracking-widest mb-3">Risques & Limites</p>
                  <div className="space-y-2">
                    {[
                      { label: "Max trades / jour", value: "2 / 3", color: "bg-primary", pct: "66%", on: true },
                      { label: "Drawdown journalier", value: "-$342 / -$500", color: "bg-warning", pct: "68%", on: true },
                      { label: "Objectif journalier", value: "+$0 / +$300", color: "bg-success", pct: "0%", on: true },
                      { label: "Cooldown", value: "18 min restantes", color: null, pct: null, on: true },
                      { label: "Fenêtre trading", value: "9h – 12h", color: null, pct: null, on: false },
                    ].map((row) => (
                      <div key={row.label} className="bg-white/40 rounded-lg px-3 py-2">
                        <div className="flex justify-between items-center mb-1">
                          <p className="text-xs font-semibold">{row.label}</p>
                          <div className={`w-7 h-3.5 rounded-full relative shrink-0 ${row.on ? "bg-primary" : "bg-base-300"}`}>
                            <span className={`absolute top-0.5 w-2.5 h-2.5 rounded-full bg-white shadow ${row.on ? "left-3.5" : "left-0.5"}`} />
                          </div>
                        </div>
                        {row.pct !== null ? (
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-base-300 rounded-full overflow-hidden">
                              <div className={`h-full ${row.color} rounded-full`} style={{ width: row.pct }} />
                            </div>
                            <span className="text-xs opacity-50 tabular-nums shrink-0">{row.value}</span>
                          </div>
                        ) : (
                          <p className="text-xs opacity-50">{row.value}</p>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 bg-white/40 rounded-lg p-2 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-3.5 opacity-40 shrink-0">
                      <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clipRule="evenodd" />
                    </svg>
                    <p className="text-xs font-semibold opacity-50">Règles verrouillées — impossible à modifier</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* PROBLEM */}
      <section className="bg-white py-16 px-8 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-3">
            Ce n'est pas toi le problème.
          </h2>
          <p className="text-xl opacity-60">C'est ton cerveau.</p>
        </div>

        {/* Science callout */}
        <div className="max-w-2xl mx-auto mb-10 bg-white/40 rounded-2xl p-6 border-l-4 border-primary">
          <p className="text-xs uppercase font-bold text-primary tracking-widest mb-2">Étude scientifique — IRM 2017</p>
          <p className="text-sm leading-relaxed opacity-80">
            Des chercheurs ont scanné le cerveau de traders en activité via IRM fonctionnel.
            Résultat : pendant le trading, les zones activées sont <strong>identiques à celles d'une addiction</strong> — le circuit de la récompense s'emballe exactement comme avec une drogue.
            Plus on trade, plus la dose doit augmenter pour ressentir le même effet.
          </p>
          <p className="text-sm font-bold mt-3">Ce n'est pas un problème de discipline. C'est un problème de système.</p>
        </div>

        {/* Already tried */}
        <div className="max-w-2xl mx-auto mb-10 text-center">
          <p className="text-base opacity-60 leading-relaxed">
            Tu as déjà essayé les daily loss limits sur ton logiciel, bloqué TradingView, planifié des alertes.
            <strong className="text-base-content opacity-100"> Rien n'a fonctionné — jamais longtemps.</strong>
            <br />Parce qu'aucun de ces outils ne t'empêche physiquement de passer outre.
          </p>
        </div>

        {/* Before / After */}
        <div className="grid lg:grid-cols-2 gap-6 mb-10">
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
        <div className="text-center">
          <ButtonCheckout plan="launch" className="btn-primary btn-lg" label="Aidez moi à enfin respecter mes règles" />
          <p className="text-sm opacity-40 mt-3">149,99€ · Garantie remboursement</p>
        </div>
      </section>

      {/* FOUNDER STORY */}
      <section className="bg-gradient-to-br from-white to-indigo-50 text-gray-900 py-20 px-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm uppercase font-semibold text-primary mb-4 tracking-widest">Histoire du fondateur</p>

          <div className="flex items-center gap-4 mb-8">
            <img src="/karim.jpg.png" alt="Karim" className="w-14 h-14 rounded-full object-cover shrink-0 border-2 border-indigo-100" />
            <div>
              <p className="font-bold">Karim — Fondateur de TradeLock</p>
              <p className="text-sm opacity-50">Trader propfirm depuis 3 ans</p>
            </div>
          </div>

          <div className="space-y-6 text-base leading-relaxed opacity-80">
            <p>
              Sur le papier, j'étais le trader parfait. Formation sérieuse, stratégie rentable, journal de trading bien tenu. Je faisais tout bien — du moins, c'est ce que je croyais.
            </p>
            <blockquote className="border-l-4 border-primary pl-5 text-gray-800 opacity-100 font-medium italic">
              "Après six mois, je me suis regardé dans le miroir et je ne me reconnaissais plus. Les yeux rouges d'avoir fixé des graphiques jusqu'à 3h du matin. Je cramais compte après compte en sachant exactement ce que je faisais de mal."
            </blockquote>
            <p>
              Un jour, j'ai tradé pendant un mois sur le compte d'un ami que je formais. Le détail clé : je ne pouvais trader qu'à des moments précis, et je devais respecter les règles — ce n'était pas mon argent.
            </p>
            <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 flex items-center gap-4">
              <div className="text-3xl font-black text-primary shrink-0">5</div>
              <p className="text-sm">comptes funded validés et <strong className="text-gray-900">3 000$ de payout en moins d'un mois</strong>. Mon meilleur mois depuis que je tradais.</p>
            </div>
            <p>
              La révélation : ce n'était pas un problème de discipline. C'était un problème de système. J'ai créé TradeLock pour que tu n'aies pas à vivre ce que j'ai vécu.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-60">Tu veux qu'on discute ensemble ?</p>
            <ButtonCal className="btn-outline btn-sm border-gray-300 hover:bg-gray-900 hover:text-white hover:border-gray-900" />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white py-14 px-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm uppercase font-semibold text-center text-primary mb-4 tracking-widest">
            Comment ça marche
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-10 text-center">
            Simple. Inchangeable. Automatique.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                number: "01",
                title: "5 minutes le dimanche soir",
                desc: "Max trades/jour, drawdown, cooldown. Tu configures une fois, pour la semaine. Ensuite tu ne peux plus y toucher.",
              },
              {
                number: "02",
                title: "TradeLock surveille",
                desc: "Connexion temps réel à ton compte. Chaque trade exécuté est analysé instantanément.",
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

      {/* RULE ENGINE */}
      <section className="bg-gradient-to-br from-white to-indigo-50 py-16 px-8 overflow-hidden">
        <div className="max-w-5xl mx-auto">

          {/* Header: text left + mockup right */}
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-16">
            <div className="flex-1">
              <h2 className="text-4xl lg:text-5xl font-extrabold mb-4 leading-tight">
                <span className="text-primary">10 règles.</span>
                <br />
                Zéro exception.
              </h2>
              <p className="text-lg opacity-60 max-w-lg">
                Chaque règle que tu définis est un verrou dur — pas une suggestion, pas un rappel.
                Une fois active, elle ne peut pas être contournée.
              </p>
            </div>

            {/* App mockup — hidden on mobile */}
            <div className="hidden lg:block flex-1 w-full lg:max-w-md">
              <div className="bg-white rounded-2xl shadow-2xl border border-base-200 overflow-hidden text-base-content">
                {/* Titlebar */}
                <div className="bg-white/40 px-4 py-2.5 flex items-center gap-2 border-b border-base-300">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-xs font-semibold opacity-40 mx-auto">TradeLock</span>
                </div>

                <div className="flex">
                  {/* Sidebar */}
                  <div className="w-36 bg-base-100 border-r border-base-200 p-3 shrink-0">
                    <p className="text-xs font-bold opacity-30 uppercase tracking-widest mb-3 px-2">Menu</p>
                    {["Tableau de bord", "Analytiques", "Règles", "Paramètres"].map((item) => (
                      <div
                        key={item}
                        className={`text-xs px-2 py-1.5 rounded-lg mb-0.5 font-medium ${item === "Règles" ? "bg-primary text-primary-content" : "opacity-40"}`}
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  {/* Main panel */}
                  <div className="flex-1 p-4">
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-xs font-bold">Risques & Limites</p>
                      <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full">Actif</span>
                    </div>
                    <div className="space-y-2">
                      {[
                        { label: "Max trades / jour", value: "3 trades", on: true },
                        { label: "Perte journalière", value: "-$500", on: true },
                        { label: "Objectif journalier", value: "+$300", on: true },
                        { label: "Cooldown", value: "15 min", on: true },
                        { label: "Fenêtre trading", value: "9h–12h", on: false },
                      ].map((row) => (
                        <div key={row.label} className="flex items-center justify-between bg-white/40 rounded-lg px-3 py-2">
                          <div>
                            <p className="text-xs font-semibold leading-none mb-0.5">{row.label}</p>
                            <p className="text-xs opacity-40">{row.value}</p>
                          </div>
                          <div className={`w-8 h-4 rounded-full relative shrink-0 ${row.on ? "bg-primary" : "bg-base-300"}`}>
                            <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-white shadow transition-all ${row.on ? "left-4" : "left-0.5"}`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal scrollable rules */}
          <div className="overflow-x-auto pb-4 -mx-8 px-8">
            <div className="flex gap-4" style={{ width: "max-content" }}>
              {[
                {
                  title: "Max trades / jour",
                  desc: "Bloque tout nouvel ordre dès que ta limite journalière est atteinte.",
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />,
                },
                {
                  title: "Limite de perte journalière",
                  desc: "Arrête le trading dès que ton drawdown maximum est atteint.",
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6 9 12.75l4.286-4.286a11.948 11.948 0 0 1 4.306 6.43l.776 2.898m0 0 3.182-5.511m-3.182 5.51-5.511-3.181" />,
                },
                {
                  title: "Objectif de profit journalier",
                  desc: "Verrouille tes gains — plus aucun trade une fois l'objectif atteint.",
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
                },
                {
                  title: "Limite de perte hebdomadaire",
                  desc: "Plafonne ton drawdown hebdomadaire pour protéger ton compte.",
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />,
                },
                {
                  title: "Taille max de position",
                  desc: "Limite les contrats par trade pour respecter ton money management.",
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75 2.25 12l4.179 2.25m0-4.5 5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0 4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0-5.571 3-5.571-3" />,
                },
                {
                  title: "Fenêtre de trading",
                  desc: "Bloque tous les ordres en dehors de tes horaires de session.",
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
                },
                {
                  title: "Cooldown entre trades",
                  desc: "Pause obligatoire entre deux trades — élimine le revenge trading.",
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />,
                },
                {
                  title: "Jours bloqués",
                  desc: "Désactive tout trading sur des dates spécifiques — NFP, FOMC.",
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />,
                },
                {
                  title: "Blackout news",
                  desc: "Bloque les ordres avant et après les événements macro à fort impact.",
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />,
                },
                {
                  title: "Checklist d'entrée",
                  desc: "Confirme chaque condition de ton setup avant d'envoyer un ordre.",
                  icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
                },
              ].map((rule) => (
                <div key={rule.title} className="bg-base-100 border border-base-200 rounded-2xl p-5 hover:border-primary/30 transition-colors" style={{ minWidth: "220px", maxWidth: "220px" }}>
                  <div className="bg-primary/10 rounded-xl p-2.5 w-fit mb-3">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="size-5 text-primary">
                      {rule.icon}
                    </svg>
                  </div>
                  <h3 className="font-bold text-sm mb-1.5">{rule.title}</h3>
                  <p className="text-xs opacity-50 leading-relaxed">{rule.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-white py-16 px-8">
        <div className="max-w-4xl mx-auto mb-10">
          <hr className="border-base-200" />
        </div>
        <div className="max-w-4xl mx-auto">
          <p className="text-sm uppercase font-semibold text-center text-primary mb-4 tracking-widest">
            Pricing
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-3 text-center">
            Moins qu'un mauvais trade.
          </h2>
          <p className="text-center opacity-50 mb-6">
            Soit même pas le prix d'un compte funded.
          </p>

          {/* Single plan card */}
          <div className="max-w-sm mx-auto mb-10">
            <div className="border-2 border-primary rounded-3xl p-8 space-y-6 relative">
              <div className="badge badge-warning text-xs font-bold absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-3 whitespace-nowrap">
                Offre de lancement — 50% de réduction
              </div>

              <div>
                <p className="font-bold text-lg mb-3">TradeLock — Accès complet</p>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-black">149,99€</span>
                  <span className="text-sm font-medium opacity-50">/an</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm line-through opacity-40">299,99€</span>
                  <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                    -50% pre-sale
                  </span>
                </div>

                {/* Scarcity */}
                <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-3">
                  <p className="text-xs font-bold text-red-700 mb-0.5">Prix réservé aux 100 premiers utilisateurs</p>
                  <p className="text-xs text-red-500">Plus que <span className="font-black text-red-700">28 places</span> disponibles</p>
                  <div className="mt-2 h-1.5 bg-red-100 rounded-full overflow-hidden">
                    <div className="h-full bg-red-400 rounded-full" style={{ width: "72%" }} />
                  </div>
                  <p className="text-xs text-red-400 mt-1">72 / 100 places prises</p>
                </div>
              </div>

              <ul className="space-y-3">
                {features.map((f) => (
                  <li key={f} className="flex gap-2 items-center text-sm">
                    <CheckIcon />
                    {f}
                  </li>
                ))}
              </ul>

              <ButtonCheckout plan="launch" className="btn-primary w-full" />

              <p className="text-center text-xs opacity-40">
                Prix remonte à 299,99€ au lancement officiel
              </p>

              {/* Guarantee */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5 text-green-600 shrink-0 mt-0.5">
                  <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08Z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="text-xs font-bold text-green-800">Garantie remboursement</p>
                  <p className="text-xs text-green-700 mt-0.5">Tu trades une stratégie rentable et tu ne fais pas de payout malgré TradeLock ? Je te rembourse. Point final.</p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-sm opacity-40">
            Paiement sécurisé via Stripe. Remboursement si le produit n'est pas livré.
          </p>
        </div>
      </section>


      {/* FAQ */}
      <section id="faq" className="bg-gradient-to-br from-white to-indigo-50 py-16 px-8">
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

      {/* VISION — 3 mois */}
      <section className="bg-white text-gray-900 py-20 px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-sm uppercase font-semibold text-primary mb-4 tracking-widest">Dans 3 mois</p>
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-6 leading-tight">
            Imagine ce que tu vas ressentir.
          </h2>

          <div className="grid sm:grid-cols-3 gap-4 mb-10 text-left">
            {[
              { icon: "💸", title: "Payouts réguliers", desc: "Tu enchaînes les mois à plusieurs milliers d'euros — sans dérapage émotionnel." },
              { icon: "🧠", title: "Sérénité mentale", desc: "Plus de nœud dans le ventre le matin. Tu ouvres les graphiques sans angoisse." },
              { icon: "🏃", title: "Une vraie vie", desc: "Tu fais du sport, tu dors bien, tu vois des gens. Le trading prend sa juste place." },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-indigo-100 rounded-2xl p-5">
                <p className="text-2xl mb-3">{item.icon}</p>
                <p className="font-bold text-sm mb-1">{item.title}</p>
                <p className="text-xs opacity-60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <p className="opacity-60 text-sm mb-8">
            Sans TradeLock, tu vas continuer à cramer des comptes, avoir honte de toi-même — et subir les moqueries de ton entourage.
            <strong className="text-gray-900"> Une seule chose à faire.</strong>
          </p>

          <ButtonCheckout plan="launch" className="btn-primary btn-lg w-full sm:w-auto" label="Arrêter d'être esclave de mes pulsions" />
          <p className="text-xs opacity-30 mt-3">149,99€ · Garantie remboursement · Accès prioritaire</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gradient-to-br from-white to-indigo-50 border-t border-indigo-100 py-8 px-8 text-center text-sm opacity-40">
        <p>© 2026 TradeLock. Tous droits réservés.</p>
      </footer>
    </main>
  );
}
