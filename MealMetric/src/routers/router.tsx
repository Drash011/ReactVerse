import { createBrowserRouter } from "react-router-dom";

// import Home from "../pages/Home";
import AddFood from "../pages/AddFood";
import ViewFood from "../pages/ViewFood";
import App from "../App";
import HomePage from "../pages/Home";
import EditFood from "../pages/EditFood";
import FoodDetails from "../pages/Details";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App ,
    children: [
      {
        index: true,
        Component: HomePage ,
      },
      {
        path: "add",
        Component: AddFood,
      },
      {
        path: "view",
        Component: ViewFood,
      },
      {
        path: "edit",
        children: [
          {
            path: ":foodId",
            Component: EditFood,
          },
        ],
      },
      {
        path: "/details",
        children: [
          {
            path: ":foodId",
            Component: FoodDetails,
          },
        ],
      },
    ],
  },
]);
