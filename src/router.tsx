import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from "@tanstack/react-router";
import Nav from "@/components/layout/Nav.tsx";
import Footer from "@/components/layout/Footer.tsx";
import WhatsAppButton from "@/features/home/WhatsAppButton.tsx";
import HomePage from "@/features/home/HomePage.tsx";

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Nav />
      <Outlet />
      <Footer />
      <WhatsAppButton />
    </>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const routeTree = rootRoute.addChildren([indexRoute]);

export const router = createRouter({
  routeTree,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
