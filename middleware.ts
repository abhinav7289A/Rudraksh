import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

export const { auth: middleware } = NextAuth(authConfig);

export const config = {
  // Run middleware on every /admin route. The `authorized` callback decides
  // whether to allow, redirect to login, or redirect away from login.
  matcher: ["/admin/:path*"],
};