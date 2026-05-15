import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// 1. Define which routes are public (Welcome page)
const isPublicRoute = createRouteMatcher(['/']);

export default clerkMiddleware(async (auth, request) => {
  // 2. Check if the current route is NOT public
  if (!isPublicRoute(request)) {
    // 3. Use await auth() to protect the route
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|mus?|pdf)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};