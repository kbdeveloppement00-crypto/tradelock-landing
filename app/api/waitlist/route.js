import { NextResponse } from "next/server";

export async function POST(req) {
  const { email } = await req.json();

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Email invalide" }, { status: 400 });
  }

  return NextResponse.json({ message: "Inscrit avec succès" });
}
