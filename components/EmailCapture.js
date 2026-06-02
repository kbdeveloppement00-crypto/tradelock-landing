"use client";

import { useState } from "react";

export default function EmailCapture({ className = "" }) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error();
      setSuccess(true);
    } catch {
      setError("Une erreur s'est produite. Réessaie.");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className={`alert alert-success max-w-md mx-auto ${className}`}>
        <span>Tu es sur la liste. On te prévient en premier.</span>
      </div>
    );
  }

  return (
    <div className={className}>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="ton@email.com"
          className="input input-bordered flex-1 bg-white text-base-content"
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            "Rejoindre la liste"
          )}
        </button>
      </form>
      {error && (
        <p className="text-red-400 text-sm text-center mt-2">{error}</p>
      )}
    </div>
  );
}
