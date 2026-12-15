const KEY = "portfolio:views";

async function redisCommand(command: "GET" | "INCR") {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error("Redis is not configured");

  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify([command, KEY]),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Redis request failed with status ${response.status}`);
  const data: { result?: string | number | null; error?: string } = await response.json();
  if (data.error) throw new Error("Redis command failed");
  const count = data.result == null ? 0 : Number(data.result);
  if (!Number.isSafeInteger(count) || count < 0) throw new Error("Invalid Redis count");
  return count;
}

async function handle(command: "GET" | "INCR") {
  try {
    return Response.json({ views: await redisCommand(command) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown Redis error";
    const code = message === "Redis is not configured"
      ? "REDIS_NOT_CONFIGURED"
      : /status (401|403)/.test(message)
        ? "REDIS_AUTH_FAILED"
        : message.includes("Redis command failed")
          ? "REDIS_COMMAND_FAILED"
          : "REDIS_REQUEST_FAILED";

    console.error("View counter unavailable:", { code, message });
    return Response.json(
      { error: "View count unavailable", code },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function GET() { return handle("GET"); }
export async function POST() { return handle("INCR"); }
