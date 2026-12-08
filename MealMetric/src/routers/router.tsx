import { createBrowserRouter } from "react-router-dom";

import Home from "../pages/Home";
import AddFood from "../pages/AddFood";
import ViewFood from "../pages/ViewFood";
import App from "../App";
import HomePage from "../pages/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "add",
        element: <AddFood />,
      },
      {
        path: "view",
        element: <ViewFood />,
      },
    ],
  },
]);