import { checkBotId } from "botid/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let verification: Awaited<ReturnType<typeof checkBotId>>;
  try {
    verification = await checkBotId();
  } catch (error) {
    console.error("[BotID] checkBotId failed:", error);
    return NextResponse.json(
      { ok: false, error: "verification_failed" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }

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

  const accessKey =
    process.env.WEB3FORMS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";

  if (!accessKey) {
    return NextResponse.json(
      { ok: false, error: "missing_config" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }

  return NextResponse.json(
    { ok: true, accessKey },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
