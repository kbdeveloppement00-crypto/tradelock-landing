"use client";

import { useState, useRef } from "react";

const SHEET_URL = "https://script.google.com/macros/s/AKfycbwks8leF4xpqCMOA1DTYbZDuQICJfkToqPn-n5v3GeBjubWq9c3ArbqxOlqXbnmLvNyOg/exec";

export default function ModalWaitlist({ className = "", label = "Rejoindre la liste" }) {
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const dialogRef = useRef(null);

  const openModal = () => {
    setSuccess(false);
    setError("");
    setPrenom("");
    setEmail("");
    dialogRef.current?.showModal();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prenom.trim() || !email.includes("@")) {
      setError("Merci de remplir tous les champs correctement.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      await fetch(SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prenom: prenom.trim(), email: email.trim() }),
      });
      setSuccess(true);
    } catch {
      setError("Une erreur est survenue. Réessaie.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button className={`btn ${className}`} onClick={openModal}>
        {label}
      </button>

      <dialog ref={dialogRef} className="modal">
        <div className="modal-box max-w-sm">
          {!success ? (
            <>
              <h3 className="font-extrabold text-lg mb-1">Rejoins la liste d'attente</h3>
              <p className="text-sm opacity-60 mb-6">Accès prioritaire au lancement + tarif de lancement garanti.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Prénom</label>
                  <input
                    type="text"
                    placeholder="Ton prénom"
                    className="input input-bordered w-full"
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Email</label>
                  <input
                    type="email"
                    placeholder="ton@email.com"
                    className="input input-bordered w-full"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                {error && <p className="text-sm text-red-500">{error}</p>}

                <button type="submit" className="btn btn-primary w-full" disabled={isLoading}>
                  {isLoading && <span className="loading loading-spinner loading-xs" />}
                  {isLoading ? "Envoi..." : "Je rejoins la liste"}
                </button>

                <p className="text-xs opacity-40 text-center">Pas de spam. Désinscription en un clic.</p>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <p className="text-3xl mb-3">🎉</p>
              <h3 className="font-extrabold text-lg mb-2">Tu es sur la liste !</h3>
              <p className="text-sm opacity-60 mb-6">On te prévient en premier dès que TradeLock est disponible.</p>
              <button className="btn btn-primary w-full" onClick={() => dialogRef.current?.close()}>
                Fermer
              </button>
            </div>
          )}
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>Fermer</button>
        </form>
      </dialog>
    </>
  );
}
