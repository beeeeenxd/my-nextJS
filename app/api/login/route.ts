import { NextRequest, NextResponse } from "next/server";
import { findUserByEmail } from "../../../lib/db";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const email = body?.email?.toString().trim().toLowerCase();
  const password = body?.password?.toString();

  if (!email || !password) {
    return NextResponse.json({ message: "Email and password are required." }, { status: 400 });
  }

  const user = await findUserByEmail(email);
  if (!user || user.password !== password) {
    return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
  }

  return NextResponse.json({ message: "Authenticated." });
}
