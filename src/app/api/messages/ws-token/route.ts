import { NextResponse } from "next/server";
import { isDemoMode } from "@/lib/demoMode";
import { getSignedProxyContext, createSignedWsToken } from "@/lib/messagingProxy";

const DEFAULT_WS_URL = process.env.MESSAGING_WORKER_WS_URL ?? "";

type RequestBody = {
  conversationId?: string;
};

export async function POST(request: Request): Promise<Response> {
  try {
    if (isDemoMode()) {
      return NextResponse.json(
        { error: "Realtime websocket is disabled in demo mode." },
        { status: 501 },
      );
    }

    if (!DEFAULT_WS_URL) {
      return NextResponse.json(
        { error: "MESSAGING_WORKER_WS_URL is not configured." },
        { status: 500 },
      );
    }

    const body = (await request.json()) as RequestBody;
    if (!body.conversationId) {
      return NextResponse.json(
        { error: "conversationId is required." },
        { status: 400 },
      );
    }

    const { context } = await getSignedProxyContext();
    const { token, expiresAt } = createSignedWsToken({
      userId: context.userId,
      domainId: context.domainId,
      conversationId: body.conversationId,
    });

    const wsUrl = new URL(DEFAULT_WS_URL);
    wsUrl.searchParams.set("token", token);
    wsUrl.searchParams.set("conversationId", body.conversationId);

    return NextResponse.json({
      wsUrl: wsUrl.toString(),
      expiresAt,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to mint ws token";
    if (message === "UNAUTHENTICATED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
