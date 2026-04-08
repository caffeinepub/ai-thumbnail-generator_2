import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import React from "react";
import { ThumbnailProvider } from "./hooks/useThumbnailContext";

// Pages (lazy loaded)
const HomePage = React.lazy(() => import("./pages/Home"));
const CreatePage = React.lazy(() => import("./pages/Create"));
const ResultPage = React.lazy(() => import("./pages/Result"));

// Loading fallback
function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-screen">
      <span
        className="w-8 h-8 rounded-full border-2 border-t-primary border-primary/20 animate-spin-fast block"
        style={{ borderStyle: "solid" }}
      />
    </div>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <React.Suspense fallback={<PageLoader />}>
      <HomePage />
    </React.Suspense>
  ),
});

const createRoute_ = createRoute({
  getParentRoute: () => rootRoute,
  path: "/create",
  component: () => (
    <React.Suspense fallback={<PageLoader />}>
      <CreatePage />
    </React.Suspense>
  ),
});

const resultRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/result",
  component: () => (
    <React.Suspense fallback={<PageLoader />}>
      <ResultPage />
    </React.Suspense>
  ),
});

const routeTree = rootRoute.addChildren([homeRoute, createRoute_, resultRoute]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 1000 * 60 * 2, retry: 1 },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="dark">
        <ThumbnailProvider>
          <RouterProvider router={router} />
        </ThumbnailProvider>
      </div>
    </QueryClientProvider>
  );
}
