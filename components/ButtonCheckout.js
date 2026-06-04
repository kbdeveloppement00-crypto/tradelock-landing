"use client";

import { useState } from "react";
import toast from "react-hot-toast";

const ButtonCheckout = ({ plan, className = "", label = "Pré-commander maintenant" }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    if (isLoading) return;
    setIsLoading(true);

    try {
      const res = await fetch("/api/billing/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan,
          successUrl: window.location.origin + "/success",
          cancelUrl: window.location.href,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur serveur");
      window.location.href = data.url;
    } catch (err) {
      toast.error(err.message);
      setIsLoading(false);
    }
  };

  return (
    <button
      className={`btn ${className}`}
      onClick={handleCheckout}
      disabled={isLoading}
    >
      {isLoading && <span className="loading loading-spinner loading-xs" />}
      {isLoading ? "Redirection..." : label}
    </button>
  );
};

export default ButtonCheckout;
