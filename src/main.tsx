import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider as RedixProvider } from "react-redux";
import { RouterProvider } from "react-router";

import { Toaster } from "./components/ui/sonner.tsx";
import "./index.css";
import { ThemeProvider } from "./providers/them.provider.tsx";
import { store } from "./redux/store.ts";
import { router } from "./routes/index.tsx";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RedixProvider store={store}>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <RouterProvider router={router} />
        <Toaster />
      </ThemeProvider>
    </RedixProvider>
  </StrictMode>
);
