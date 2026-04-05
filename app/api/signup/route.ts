import { NextRequest, NextResponse } from "next/server";
import { createUser, findUserByEmail } from "../../../lib/db";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const email = body?.email?.toString().trim().toLowerCase();
  const password = body?.password?.toString();

  if (!email || !password) {
    return NextResponse.json({ message: "Email and password are required." }, { status: 400 });
  }

  const existing = await findUserByEmail(email);
  if (existing) {
    return NextResponse.json({ message: "A user with this email already exists." }, { status: 409 });
  }

  try {
    await createUser(email, password, "admin");
    return NextResponse.json({ message: "Account created successfully." }, { status: 201 });
  } catch {
    return NextResponse.json({ message: "Unable to create account." }, { status: 500 });
  }
}
