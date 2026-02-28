import { verifyPassword, setAdminCookie } from "@/lib/admin/auth";

export async function POST(req: Request) {
  const { password } = await req.json();

  if (!password || typeof password !== "string") {
    return Response.json({ error: "Password required" }, { status: 400 });
  }

  if (!verifyPassword(password)) {
    return Response.json({ error: "Invalid password" }, { status: 401 });
  }

  await setAdminCookie();
  return Response.json({ ok: true });
}
