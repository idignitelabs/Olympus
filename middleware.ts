export { auth as middleware } from "@/lib/auth";

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/meetings/:path*",
    "/tasks/:path*",
    "/projects/:path*",
    "/crm/:path*",
    "/profile/:path*",
  ],
};
