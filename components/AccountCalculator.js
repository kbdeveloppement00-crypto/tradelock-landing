"use client";

import { useState } from "react";

const COST_PER_ACCOUNT = 150;
const AVG_PAYOUT = 1000;
const TRADELOCK_PRICE = 250;

export default function AccountCalculator() {
  const [accounts, setAccounts] = useState(3);

  const challengeCost = accounts * COST_PER_ACCOUNT;
  const missedPayout = accounts * AVG_PAYOUT;
  const totalLoss = challengeCost + missedPayout;
  const ratio = (totalLoss / TRADELOCK_PRICE).toFixed(1);
  const savings = totalLoss - TRADELOCK_PRICE;

  const decrement = () => setAccounts((n) => Math.max(0, n - 1));
  const increment = () => setAccounts((n) => Math.min(20, n + 1));

  const fmt = (n) => n.toLocaleString("fr-FR");

  return (
    <section className="bg-base-200 py-16 px-8">
      <div className="max-w-sm mx-auto text-center">
        <p className="text-sm uppercase font-semibold text-primary mb-3 tracking-widest">
          Calculatrice
        </p>
        <h2 className="text-2xl font-extrabold mb-1">
          Combien t'ont coûté tes émotions ?
        </h2>
        <p className="opacity-60 text-sm mb-8">
          Combien de comptes funded as-tu cramé l'année dernière ?
        </p>

        {/* Counter */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <button
            onClick={decrement}
            className="btn btn-circle btn-outline btn-sm text-lg"
            aria-label="Diminuer"
          >
            −
          </button>
          <div className="w-24">
            <p className="text-5xl font-black tabular-nums leading-none">{accounts}</p>
            <p className="text-xs opacity-50 mt-1">
              compte{accounts !== 1 ? "s" : ""} cramé{accounts !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={increment}
            className="btn btn-circle btn-outline btn-sm text-lg"
            aria-label="Augmenter"
          >
            +
          </button>
        </div>

        {/* Result */}
        {accounts === 0 ? (
          <div className="bg-base-100 rounded-2xl p-5 border border-base-300">
            <p className="font-bold">Aucun compte cramé ?</p>
            <p className="opacity-60 text-sm mt-1">
              Soit tu es déjà discipliné, soit tu n'as pas encore commencé.
            </p>
          </div>
        ) : (
          <>
            {/* Breakdown */}
            <div className="bg-base-100 rounded-2xl p-4 border border-base-300 text-sm mb-3 space-y-2 text-left">
              <div className="flex justify-between">
                <span className="opacity-60">Challenges perdus</span>
                <span className="font-semibold tabular-nums">{fmt(challengeCost)}€</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60">Payouts manqués</span>
                <span className="font-semibold tabular-nums text-orange-500">+ {fmt(missedPayout)}€</span>
              </div>
              <div className="border-t border-base-300 pt-2 flex justify-between font-bold">
                <span>Perte totale réelle</span>
                <span className="text-red-600 tabular-nums">{fmt(totalLoss)}€</span>
              </div>
            </div>

            {/* Comparison */}
            <div className="bg-red-50 border border-red-100 rounded-2xl p-4 mb-3">
              <p className="text-3xl font-black text-red-600 tabular-nums">{fmt(totalLoss)}€</p>
              <p className="opacity-70 text-sm mt-1">perdus parce que tu n'as pas respecté tes règles.</p>
            </div>

            <div className="bg-base-100 rounded-2xl p-4 border border-base-300 text-sm leading-relaxed">
              <p className="opacity-70">
                TradeLock Pro à <strong className="opacity-100">250€/an</strong> t'aurait
                coûté <strong className="opacity-100">{ratio}x moins</strong>. Tu aurais gardé{" "}
                <strong className="opacity-100">{fmt(savings)}€</strong> en poche.
              </p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
