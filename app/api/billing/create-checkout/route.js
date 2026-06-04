import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const PLANS = {
  launch: process.env.STRIPE_PRICE_ID_LAUNCH,
};

export async function POST(req) {
  try {
    const { plan, successUrl, cancelUrl } = await req.json();

    const priceId = PLANS[plan];
    if (!priceId) {
      return NextResponse.json({ error: "Plan invalide" }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: successUrl || `${req.headers.get("origin")}/success`,
      cancel_url: cancelUrl || req.headers.get("origin"),
      allow_promotion_codes: true,
      payment_intent_data: {
        metadata: { plan, presale: "true" },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json(
      { error: err.message || "Erreur serveur" },
      { status: 500 }
    );
  }
}
