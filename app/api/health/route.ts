import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    env: {
      CLERK_KEY: !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
      CLERK_SECRET: !!process.env.CLERK_SECRET_KEY,
      DATABASE_URL: !!process.env.DATABASE_URL,
      OPENAI_KEY: !!process.env.OPENAI_API_KEY,
      ENCRYPTION_KEY: !!process.env.ENCRYPTION_KEY,
      APP_URL: process.env.NEXT_PUBLIC_APP_URL ?? "not set",
    },
  });
}
