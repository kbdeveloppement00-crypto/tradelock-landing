import ConfettiEffect from "@/components/ConfettiEffect";

export const metadata = {
  title: "Merci — TradeLock",
  description: "Bienvenue dans les premiers utilisateurs de TradeLock.",
};

const LockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="size-10"
  >
    <path
      fillRule="evenodd"
      d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z"
      clipRule="evenodd"
    />
  </svg>
);

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-8 py-20 text-center">
      <ConfettiEffect />

      <div className="mb-6 text-primary">
        <LockIcon />
      </div>

      <h1 className="text-4xl lg:text-5xl font-extrabold mb-4 leading-tight max-w-xl text-base-content">
        Merci pour ta confiance.
      </h1>

      <p className="text-lg opacity-60 max-w-lg leading-relaxed mb-10 text-base-content">
        Tu fais partie des premiers à croire en TradeLock. On s'engage à te livrer
        le produit le plus exceptionnel possible — conçu pour t'aider à trader
        avec discipline, jour après jour.
      </p>

      <div className="border border-base-200 rounded-2xl p-6 max-w-sm w-full mb-10 space-y-3 text-left">
        <div className="flex items-start gap-3">
          <span className="text-green-500 font-black text-lg leading-none">✓</span>
          <p className="text-sm text-base-content opacity-80">Accès prioritaire dès le lancement</p>
        </div>
        <div className="flex items-start gap-3">
          <span className="text-green-500 font-black text-lg leading-none">✓</span>
          <p className="text-sm text-base-content opacity-80">Prix de lancement verrouillé à vie</p>
        </div>
        <div className="flex items-start gap-3">
          <span className="text-green-500 font-black text-lg leading-none">✓</span>
          <p className="text-sm text-base-content opacity-80">Tu recevras un email dès que c'est prêt</p>
        </div>
      </div>

      <a href="/" className="btn btn-primary btn-lg">
        Retour à l'accueil
      </a>
    </main>
  );
}
