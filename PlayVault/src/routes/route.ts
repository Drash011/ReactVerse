import { createBrowserRouter } from "react-router";
import App from "../App";
import HomePage from "../Page/HomePage";
import AddPage from "../Page/AddPage";
import ViewPage from "../Page/ViewPage";
import EditPage from "../Page/EditPage";
import DetailsPage from "../Page/DetailsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        path: "home",
        Component: HomePage,
      },{
        path: "add-page",
        Component: AddPage,
      },{
        path: "view-page",
        Component: ViewPage,
      },{
        path: "edit-page/:GameId",
        Component: EditPage,
      },{
        path: "detail-page/:GameId",
        Component: DetailsPage,
      },
    ],
  },
]);
