import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { Onboarding } from "./pages/Onboarding";
import { Planner } from "./pages/Planner";
import { History } from "./pages/History";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Landing },
      { path: "onboarding", Component: Onboarding },
      { path: "planner", Component: Planner },
      { path: "history", Component: History },
    ],
  },
]);
