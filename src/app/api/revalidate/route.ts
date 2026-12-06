import { createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";

// Called by the backend right after an admin changes the platform logo theme
// (PATCH /admin/app-settings), so the landing picks it up without waiting for the
// 10-minute fallback. Re-renders every language page under the root layout.
//
//   POST /api/revalidate   Authorization: Bearer <REVALIDATE_SECRET>

/** Constant-time compare; hashing first makes both sides the same length. */
function sameSecret(given: string, expected: string): boolean {
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  // Not configured → the endpoint is off (the 10-minute fallback still applies).
  if (!secret) return Response.json({ error: "Not configured" }, { status: 404 });

  const header = request.headers.get("authorization") ?? "";
  const given = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!given || !sameSecret(given, secret)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  // `/`, `/uk`, `/pl`, `/lt`, `/de`, `/ru` all render through this one layout.
  revalidatePath("/[[...lng]]", "layout");
  return Response.json({ revalidated: true });
}
