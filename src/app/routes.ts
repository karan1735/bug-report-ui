import { createBrowserRouter } from "react-router";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { SubmitBug } from "./pages/SubmitBug";
import { BugList } from "./pages/BugList";
import { Settings } from "./pages/Settings";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/app",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "submit-bug", Component: SubmitBug },
      { path: "bug-list", Component: BugList },
      { path: "settings", Component: Settings },
    ],
  },
]);
