import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/admin/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isAdminRoute = nextUrl.pathname.startsWith("/admin");
      const isLoginPage = nextUrl.pathname === "/admin/login";

      // Logged-in users hitting the login page bounce into the dashboard
      if (isLoggedIn && isLoginPage) {
        return Response.redirect(new URL("/admin/courses", nextUrl));
      }

      // Any admin route except the login page requires a session
      if (isAdminRoute && !isLoginPage) {
        return isLoggedIn;
      }

      return true;
    },
  },
  providers: [], // populated in auth.ts (where Prisma is allowed)
} satisfies NextAuthConfig;