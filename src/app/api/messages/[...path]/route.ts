import { NextResponse } from "next/server";
import { isDemoMode } from "@/lib/demoMode";
import { handleDemoMessagesRequest } from "@/lib/demoMessagesApi";
import { proxyToMessagingWorker } from "@/lib/messagingProxy";

type Context = {
  params: Promise<{
    path?: string[];
  }>;
};

async function handle(request: Request, context: Context): Promise<Response> {
  try {
    const params = await context.params;
    if (isDemoMode()) {
      return handleDemoMessagesRequest(request, params.path ?? []);
    }
    const path = (params.path ?? []).join("/");
    const workerPath = `/api/messages/${path}`;
    return proxyToMessagingWorker(request, workerPath);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Messaging proxy failed";
    if (message === "UNAUTHENTICATED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export const GET = handle;
export const POST = handle;
