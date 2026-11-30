import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, signSessionToken } from "@/lib/auth";
import { registerUser } from "@/lib/userStore";
import { extractFieldErrors, registerSchema } from "@/lib/validations";

export async function POST(request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors = extractFieldErrors(parsed.error);
      const firstError =
        Object.values(fieldErrors)[0] || "Invalid registration details.";
      return NextResponse.json(
        { error: firstError, fieldErrors },
        { status: 400 }
      );
    }

    const result = await registerUser({
      name: parsed.data.name,
      email: parsed.data.email,
      password: parsed.data.password,
      role: parsed.data.role,
      courtBench: parsed.data.courtBench,
    });

    if (result.error || !result.user) {
      return NextResponse.json(
        { error: result.error || "Unable to register account." },
        { status: 409 }
      );
    }

    const isHttps =
      request.nextUrl.protocol === "https:" ||
      request.headers.get("x-forwarded-proto") === "https";

    const token = await signSessionToken(result.user);
    const response = NextResponse.json({ user: result.user }, { status: 201 });
    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: "Registration service error." },
      { status: 500 }
    );
  }
}
