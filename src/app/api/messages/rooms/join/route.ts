type RoomRecordPolicy = "public_ephemeral" | "private";

type JoinRoomBody = {
  nodeId: string;
  title: string;
  recordPolicy: RoomRecordPolicy;
};

type RoomEntry = {
  conversationId: string;
  nodeId: string;
  title: string;
  recordPolicy: RoomRecordPolicy;
};

const roomMapKey = "__vkcRoomMap";

const getRoomMap = (): Record<string, RoomEntry> => {
  const globalAny = globalThis as typeof globalThis & {
    [roomMapKey]?: Record<string, RoomEntry>;
  };
  if (!globalAny[roomMapKey]) {
    globalAny[roomMapKey] = {};
  }
  return globalAny[roomMapKey]!;
};

const isRecordPolicy = (value: unknown): value is RoomRecordPolicy =>
  value === "public_ephemeral" || value === "private";

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

export async function POST(request: Request) {
  let body: JoinRoomBody | null = null;
  try {
    body = (await request.json()) as JoinRoomBody;
  } catch {
    return new Response(
      JSON.stringify({ error: "Invalid JSON body" }),
      { status: 400, headers: { "content-type": "application/json" } }
    );
  }

  if (
    !body ||
    !isNonEmptyString(body.nodeId) ||
    !isNonEmptyString(body.title) ||
    !isRecordPolicy(body.recordPolicy)
  ) {
    return new Response(
      JSON.stringify({ error: "Invalid payload" }),
      { status: 400, headers: { "content-type": "application/json" } }
    );
  }

  const map = getRoomMap();
  const existing = map[body.nodeId];
  if (existing) {
    return new Response(
      JSON.stringify({
        conversationId: existing.conversationId,
        recordPolicy: existing.recordPolicy,
        title: existing.title,
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  }

  const conversationId = `room_${body.nodeId}`;
  map[body.nodeId] = {
    conversationId,
    nodeId: body.nodeId,
    title: body.title,
    recordPolicy: body.recordPolicy,
  };

  return new Response(
    JSON.stringify({
      conversationId,
      recordPolicy: body.recordPolicy,
      title: body.title,
    }),
    { status: 200, headers: { "content-type": "application/json" } }
  );
}
