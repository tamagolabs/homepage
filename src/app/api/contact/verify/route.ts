import { checkBotId } from "botid/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const verification = await checkBotId();

  if (verification.isBot) {
    return NextResponse.json(
      { ok: false, error: "bot_detected" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  let botcheck = false;
  try {
    const body = (await request.json()) as { botcheck?: unknown };
    botcheck = body?.botcheck === true;
  } catch {
    // Ignore empty or non-JSON request bodies
  }

  if (botcheck) {
    return NextResponse.json(
      { ok: false, error: "bot_detected" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  return NextResponse.json(
    { ok: true },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
