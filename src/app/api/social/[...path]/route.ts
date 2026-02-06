import { NextResponse } from "next/server";
import { isDemoMode } from "@/lib/demoMode";
import { handleDemoSocialRequest } from "@/lib/demoSocialApi";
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
      return handleDemoSocialRequest(request, params.path ?? []);
    }
    const path = (params.path ?? []).join("/");
    return proxyToMessagingWorker(request, `/api/social/${path}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Social proxy failed";
    if (message === "UNAUTHENTICATED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export const GET = handle;
export const POST = handle;
