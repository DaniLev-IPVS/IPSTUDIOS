import "server-only";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verify } from "./sign";

export async function isAdmin(): Promise<boolean> {
  const c = await verify((await cookies()).get(ADMIN_COOKIE)?.value);
  return c?.r === "admin";
}
